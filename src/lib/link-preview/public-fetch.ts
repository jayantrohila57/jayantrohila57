import { lookup } from "node:dns/promises";
import { request } from "node:https";
import { isIP } from "node:net";
import ipaddr from "ipaddr.js";

const timeoutMs = 4200;
const maxRedirects = 3;
const raster = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
]);

function secureUrl(url: URL) {
  const hostname = url.hostname;
  return (
    url.protocol === "https:" &&
    !url.username &&
    !url.password &&
    !url.port &&
    !isIP(hostname) &&
    hostname.includes(".") &&
    /^[a-z0-9.-]+$/u.test(hostname)
  );
}

export function httpsUrl(value: string | undefined, base: URL) {
  if (!value || value.length > 2048) return undefined;
  try {
    const url = new URL(value, base);
    return secureUrl(url) ? url : undefined;
  } catch {
    return undefined;
  }
}

export async function fetchPublic(
  initial: URL,
  kind: "html" | "image",
): Promise<{ body: Buffer; contentType: string; url: URL }> {
  const signal = AbortSignal.timeout(timeoutMs);
  const limit = kind === "html" ? 384 * 1024 : 1024 * 1024;
  let url = initial;

  for (let i = 0; i <= maxRedirects; i += 1) {
    if (!secureUrl(url)) throw new Error("Unsupported destination");
    const records = await lookup(url.hostname, { all: true });
    if (
      !records.length ||
      records.some(
        ({ address }) => ipaddr.process(address).range() !== "unicast",
      )
    ) {
      throw new Error("Destination is not public");
    }
    signal.throwIfAborted();
    const resolved = records.find(({ family }) => family === 4) ?? records[0];
    const current = url;
    const result = await new Promise<
      { location: string } | { body: Buffer; contentType: string }
    >((resolve, reject) => {
      const req = request(
        {
          hostname: resolved.address,
          servername: current.hostname,
          path: current.pathname + current.search,
          method: "GET",
          agent: false,
          signal,
          headers: {
            Host: current.host,
            Accept:
              kind === "html"
                ? "text/html,application/xhtml+xml"
                : "image/avif,image/webp,image/png,image/jpeg,image/gif",
            "User-Agent": "JayantRohila Link Preview/1.0",
            "Accept-Encoding": "identity",
          },
        },
        (res) => {
          const status = res.statusCode ?? 0;
          const location = res.headers.location;
          if ([301, 302, 303, 307, 308].includes(status) && location) {
            res.destroy();
            resolve({ location });
            return;
          }
          const contentType = String(res.headers["content-type"] ?? "")
            .split(";")[0]
            .trim()
            .toLowerCase();
          if (
            status !== 200 ||
            (kind === "html"
              ? !["text/html", "application/xhtml+xml"].includes(contentType)
              : !raster.has(contentType)) ||
            (res.headers["content-encoding"] &&
              res.headers["content-encoding"] !== "identity") ||
            (Number(res.headers["content-length"]) > limit && kind === "image")
          ) {
            res.destroy();
            reject(new Error("Unsupported response"));
            return;
          }
          const chunks: Buffer[] = [];
          let length = 0;
          res.on("error", reject);
          res.on("data", (chunk: Buffer) => {
            length += chunk.length;
            if (length > limit) {
              if (kind === "html") {
                chunks.push(chunk.subarray(0, chunk.length - (length - limit)));
                resolve({ body: Buffer.concat(chunks, limit), contentType });
              } else reject(new Error("Image too large"));
              res.destroy();
              return;
            }
            chunks.push(chunk);
          });
          res.on("end", () =>
            resolve({ body: Buffer.concat(chunks, length), contentType }),
          );
        },
      );
      req.on("error", reject);
      req.end();
    });
    if (!("location" in result)) return { ...result, url: current };
    const next = httpsUrl(result.location, current);
    if (!next) throw new Error("Unsupported redirect");
    url = next;
  }
  throw new Error("Too many redirects");
}

export function isRasterImage(body: Buffer, type: string) {
  switch (type) {
    case "image/png":
      return body
        .subarray(0, 8)
        .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    case "image/jpeg":
      return (
        body.length > 3 && body[0] === 255 && body[1] === 216 && body[2] === 255
      );
    case "image/webp":
      return (
        body.toString("ascii", 0, 4) === "RIFF" &&
        body.toString("ascii", 8, 12) === "WEBP"
      );
    case "image/gif":
      return ["GIF87a", "GIF89a"].includes(body.toString("ascii", 0, 6));
    case "image/avif":
      return (
        body.toString("ascii", 4, 8) === "ftyp" &&
        ["avif", "avis"].includes(body.toString("ascii", 8, 12))
      );
    default:
      return false;
  }
}
