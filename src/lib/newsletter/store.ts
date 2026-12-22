import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { isAbsolute, join, resolve } from "node:path";

export const newsletterCookie = "newsletter-management";
const hash = (value: string) =>
  createHash("sha256").update(value).digest("hex");
type StoredSubscription = {
  email: string;
  consent: "newsletter";
  requestedAt: string;
  managementHash?: string;
  unsubscribedAt?: string;
};

function storageDirectory() {
  const configured = process.env.NEWSLETTER_STORAGE_DIR;
  if (configured && isAbsolute(configured) && !process.env.VERCEL)
    return resolve(configured);
  if (process.env.NODE_ENV === "development" && !process.env.VERCEL)
    return join(process.cwd(), ".private-data", "newsletter");
  return null;
}

function parseManagement(value?: string) {
  if (!value || value.length > 140) return null;
  const [key, token, extra] = value.split(".");
  if (
    extra ||
    !key ||
    !token ||
    !/^[a-f0-9]{64}$/u.test(key) ||
    !/^[a-f0-9]{64}$/u.test(token)
  )
    return null;
  return { key, token };
}

function matches(record: StoredSubscription, token: string) {
  return (
    !!record.managementHash &&
    /^[a-f0-9]{64}$/u.test(record.managementHash) &&
    timingSafeEqual(
      Buffer.from(record.managementHash, "hex"),
      Buffer.from(hash(token), "hex"),
    )
  );
}

async function readRecord(
  directory: string,
  key: string,
): Promise<StoredSubscription | null> {
  try {
    return JSON.parse(await readFile(join(directory, `${key}.json`), "utf8"));
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT")
      return null;
    throw error;
  }
}

export async function collectNewsletterEmail(
  email: string,
  management?: string,
) {
  const directory = storageDirectory();
  if (!directory) return null;
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const key = hash(email);
  const token = randomBytes(32).toString("hex");
  const current = parseManagement(management);
  const record: StoredSubscription = {
    email,
    consent: "newsletter",
    requestedAt: new Date().toISOString(),
    managementHash: hash(token),
  };
  const path = join(directory, `${key}.json`);
  try {
    await writeFile(path, JSON.stringify(record), { flag: "wx", mode: 0o600 });
    return `${key}.${token}`;
  } catch (error) {
    if (!(error instanceof Error && "code" in error && error.code === "EEXIST"))
      throw error;
  }
  // Only the browser holding the existing management token can change or renew it.
  if (current?.key === key) {
    const old = await readRecord(directory, key);
    if (old && matches(old, current.token)) {
      if (old.unsubscribedAt)
        await writeFile(path, JSON.stringify(record), { mode: 0o600 });
      return old.unsubscribedAt ? `${key}.${token}` : management;
    }
  }
  // Return an indistinguishable random credential on duplicate requests from
  // other browsers. It cannot access or modify the existing subscriber record.
  return `${key}.${token}`;
}

export async function getManagedSubscription(value?: string) {
  const directory = storageDirectory();
  const management = parseManagement(value);
  if (!directory || !management) return null;
  const record = await readRecord(directory, management.key);
  if (!record || !matches(record, management.token)) return null;
  return { email: record.email, unsubscribed: Boolean(record.unsubscribedAt) };
}

export async function unsubscribeNewsletter(value?: string) {
  const directory = storageDirectory();
  const management = parseManagement(value);
  if (!directory || !management) return false;
  const record = await readRecord(directory, management.key);
  if (!record || !matches(record, management.token)) return false;
  if (!record.unsubscribedAt) {
    await writeFile(
      join(directory, `${management.key}.json`),
      JSON.stringify({ ...record, unsubscribedAt: new Date().toISOString() }),
      { mode: 0o600 },
    );
  }
  return true;
}
