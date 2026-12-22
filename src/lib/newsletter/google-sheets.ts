import { createSign } from "node:crypto";

const tab = "Subscribers";
const scope = "https://www.googleapis.com/auth/spreadsheets";
const tokenUrl = "https://oauth2.googleapis.com/token";
const apiUrl = "https://sheets.googleapis.com/v4/spreadsheets";
const hex = /^[a-f0-9]{64}$/u;

export type SheetSubscription = {
  key: string;
  email: string;
  consent: "newsletter";
  requestedAt: string;
  managementHash: string;
  unsubscribedAt?: string;
};

export type SheetsConfig = {
  sheetId: string;
  gridId: number;
  clientEmail: string;
  privateKey: string;
};

export function googleSheetsConfig(): SheetsConfig | null {
  const sheetId = process.env.NEWSLETTER_GOOGLE_SHEET_ID;
  const gridId = Number(process.env.NEWSLETTER_GOOGLE_SHEET_GRID_ID ?? "0");
  try {
    const account = JSON.parse(
      process.env.NEWSLETTER_GOOGLE_SERVICE_ACCOUNT_JSON ?? "null",
    );
    if (
      !sheetId ||
      !/^[A-Za-z0-9_-]{20,200}$/u.test(sheetId) ||
      !Number.isSafeInteger(gridId) ||
      gridId < 0 ||
      account?.type !== "service_account" ||
      typeof account.client_email !== "string" ||
      !account.client_email.endsWith(".iam.gserviceaccount.com") ||
      typeof account.private_key !== "string" ||
      !account.private_key.startsWith("-----BEGIN PRIVATE KEY-----")
    )
      return null;
    return {
      sheetId,
      gridId,
      clientEmail: account.client_email,
      privateKey: account.private_key,
    };
  } catch {
    return null;
  }
}

let tokenCache:
  | {
      identity: string;
      token: string;
      validUntil: number;
    }
  | undefined;
let pendingToken: Promise<string> | undefined;

async function accessToken(config: SheetsConfig, request: typeof fetch) {
  const identity = config.clientEmail;
  if (
    tokenCache?.identity === identity &&
    tokenCache.validUntil > Date.now() + 60000
  )
    return tokenCache.token;
  if (pendingToken) return pendingToken;
  pendingToken = (async () => {
    const iat = Math.floor(Date.now() / 1000);
    const encode = (value: object) =>
      Buffer.from(JSON.stringify(value)).toString("base64url");
    const assertion = [
      encode({ alg: "RS256", typ: "JWT" }),
      encode({
        iss: config.clientEmail,
        scope,
        aud: tokenUrl,
        iat,
        exp: iat + 3600,
      }),
    ].join(".");
    const signature = createSign("RSA-SHA256")
      .update(assertion)
      .sign(config.privateKey)
      .toString("base64url");
    const response = await request(tokenUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: `${assertion}.${signature}`,
      }),
    });
    if (!response.ok) throw new Error("Newsletter authentication unavailable");
    const data = await response.json();
    if (
      typeof data.access_token !== "string" ||
      typeof data.expires_in !== "number"
    )
      throw new Error("Newsletter authentication unavailable");
    tokenCache = {
      identity,
      token: data.access_token,
      validUntil: Date.now() + data.expires_in * 1000,
    };
    return tokenCache.token;
  })();
  try {
    return await pendingToken;
  } finally {
    pendingToken = undefined;
  }
}

type Row = { values: { userEnteredValue: { stringValue: string } }[] };
const cells = (values: readonly string[]): Row => ({
  values: values.map((value) => ({ userEnteredValue: { stringValue: value } })),
});

export function createSheetsStore(
  config: SheetsConfig,
  request: typeof fetch = fetch,
  tokenProvider: (
    config: SheetsConfig,
    request: typeof fetch,
  ) => Promise<string> = accessToken,
) {
  const base = `${apiUrl}/${encodeURIComponent(config.sheetId)}`;
  async function call(path: string, init: RequestInit = {}) {
    const token = await tokenProvider(config, request);
    return request(base + path, {
      ...init,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
  }

  async function find(
    key: string,
  ): Promise<{ row: number; record: SheetSubscription } | null> {
    if (!hex.test(key)) return null;
    // Read only the key column until the matching row is located.
    const keysResponse = await call(
      `/values/${encodeURIComponent(`${tab}!A2:A`)}`,
    );
    if (!keysResponse.ok) throw new Error("Newsletter storage unavailable");
    const keys = (await keysResponse.json()).values ?? [];
    const index = keys.findIndex(
      (entry: unknown) => Array.isArray(entry) && entry[0] === key,
    );
    if (index < 0) return null;
    const row = index + 2;
    const valueResponse = await call(
      `/values/${encodeURIComponent(`${tab}!A${row}:G${row}`)}`,
    );
    if (!valueResponse.ok) throw new Error("Newsletter storage unavailable");
    const [
      found,
      email,
      consent,
      requestedAt,
      managementHash,
      status,
      unsubscribedAt,
    ] = (await valueResponse.json()).values?.[0] ?? [];
    if (
      found !== key ||
      typeof email !== "string" ||
      consent !== "newsletter" ||
      typeof requestedAt !== "string" ||
      typeof managementHash !== "string" ||
      !hex.test(managementHash) ||
      (status !== "active" && status !== "unsubscribed")
    )
      throw new Error("Newsletter storage integrity check failed");
    return {
      row,
      record: {
        key,
        email,
        consent,
        requestedAt,
        managementHash,
        ...(status === "unsubscribed"
          ? { unsubscribedAt: String(unsubscribedAt || requestedAt) }
          : {}),
      },
    };
  }

  async function append(record: SheetSubscription): Promise<boolean> {
    // Explicit namedRangeId values must be unique. The batch adds the key marker and
    // appends the row atomically, so concurrent requests cannot insert two rows.
    // The marker points to the header; it is an internal uniqueness constraint,
    // not a reference to a mutable row coordinate.
    const response = await call(":batchUpdate", {
      method: "POST",
      body: JSON.stringify({
        requests: [
          {
            addNamedRange: {
              namedRange: {
                namedRangeId: `subscriber_${record.key}`,
                name: `subscriber_${record.key}`,
                range: {
                  sheetId: config.gridId,
                  startRowIndex: 0,
                  endRowIndex: 1,
                  startColumnIndex: 0,
                  endColumnIndex: 1,
                },
              },
            },
          },
          {
            appendCells: {
              sheetId: config.gridId,
              rows: [
                cells([
                  record.key,
                  record.email,
                  record.consent,
                  record.requestedAt,
                  record.managementHash,
                  "active",
                  "",
                ]),
              ],
              fields: "userEnteredValue",
            },
          },
        ],
      }),
    });
    if (response.ok) return true;
    // Do not disclose whether an email is subscribed. Only treat a failed
    // insertion as an existing row when the same key can be verified.
    if (await find(record.key)) return false;
    throw new Error("Newsletter storage unavailable");
  }

  async function update(row: number, record: SheetSubscription) {
    // Update only the record with the matching key. Never write email values as
    // formulas. Owners should use filter views, rather than physically sorting.
    const current = await find(record.key);
    if (
      !current ||
      current.row !== row ||
      current.record.managementHash !== record.managementHash
    )
      throw new Error("Newsletter storage changed; retry");
    const response = await call(":batchUpdate", {
      method: "POST",
      body: JSON.stringify({
        requests: [
          {
            updateCells: {
              start: {
                sheetId: config.gridId,
                rowIndex: row - 1,
                columnIndex: 3,
              },
              rows: [
                cells([
                  record.requestedAt,
                  record.managementHash,
                  record.unsubscribedAt ? "unsubscribed" : "active",
                  record.unsubscribedAt ?? "",
                ]),
              ],
              fields: "userEnteredValue",
            },
          },
        ],
      }),
    });
    if (!response.ok) throw new Error("Newsletter storage unavailable");
  }

  return { append, find, update };
}
