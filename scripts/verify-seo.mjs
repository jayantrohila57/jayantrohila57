/** Run against a local Next production server; --indexable expects opt-in production build. */
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { get as httpGet } from "node:http";
import { parse } from "parse5";

const local =
  process.argv.find((arg) => arg.startsWith("http://127.0.0.1:")) ??
  "http://127.0.0.1:3033";
const indexable = process.argv.includes("--indexable");
const origin = "https://jayantrohila.com";
const staticRoutes = [
  "/",
  "/about",
  "/contact",
  "/education",
  "/elsewhere",
  "/experience",
  "/open-source",
  "/personal",
  "/privacy",
  "/resume",
  "/skills",
  "/terms",
  "/updates",
  "/work",
  "/writing",
];
const records = (folder, route) =>
  readdirSync(`src/data/registry/content/${folder}`)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => `/${route}/${file.replace(/\.mdx$/u, "")}`);
const expected = [
  ...staticRoutes,
  ...records("work", "work"),
  ...records("writing", "writing"),
];
const allTitles = new Set();
const allDescriptions = new Set();
const allImages = new Set();

function find(node, predicate) {
  return [
    ...(predicate(node) ? [node] : []),
    ...(node.childNodes ?? []).flatMap((child) => find(child, predicate)),
  ];
}
function attr(node, name) {
  return node.attrs?.find((attribute) => attribute.name === name)?.value;
}
function text(node) {
  return node.value ?? (node.childNodes ?? []).map(text).join("");
}
function single(nodes, name) {
  assert.equal(nodes.length, 1, name);
  return nodes[0];
}
function get(path, host = "jayantrohila.com") {
  // Direct HTTP preserves the provided Host, unlike fetch which rewrites it.
  return new Promise((resolve, reject) => {
    const request = httpGet(
      new URL(path, local),
      { headers: { Host: host } },
      (response) => {
        const buffers = [];
        response.on("data", (chunk) => buffers.push(Buffer.from(chunk)));
        response.on("error", reject);
        response.on("end", () => {
          const body = Buffer.concat(buffers);
          resolve({
            status: response.statusCode,
            headers: {
              get: (name) => {
                const value = response.headers[name.toLowerCase()];
                return Array.isArray(value)
                  ? value.join(", ")
                  : (value ?? null);
              },
            },
            text: async () => body.toString("utf8"),
            json: async () => JSON.parse(body.toString("utf8")),
            arrayBuffer: async () => body,
          });
        });
      },
    );
    request.on("error", reject);
    request.setTimeout(15_000, () =>
      request.destroy(new Error(`Local request timed out: ${path}`)),
    );
  });
}
function assertNoindex(response, label) {
  assert.match(
    response.headers.get("x-robots-tag") ?? "",
    /noindex/i,
    `${label}: noindex header`,
  );
}
function verifyPng(bytes, path) {
  assert.equal(
    bytes.subarray(0, 8).toString("hex"),
    "89504e470d0a1a0a",
    `${path}: PNG signature`,
  );
  assert.equal(bytes.readUInt32BE(16), 1200, `${path}: width`);
  assert.equal(bytes.readUInt32BE(20), 630, `${path}: height`);
}

for (const path of [...expected, "/subscriptions"]) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  const html = parse(await response.text());
  const tag = (name) =>
    find(
      html,
      (node) =>
        node.tagName === name &&
        node.namespaceURI === "http://www.w3.org/1999/xhtml",
    );
  const meta = (key, value) =>
    attr(
      single(
        tag("meta").filter((node) => attr(node, key) === value),
        `${path}: ${value}`,
      ),
      "content",
    );
  const title = text(single(tag("title"), `${path}: title`));
  const description = meta("name", "description");
  assert.ok(title.length > 8 && !allTitles.has(title), `${path}: unique title`);
  assert.ok(
    description &&
      description.length <= 160 &&
      !allDescriptions.has(description),
    `${path}: unique description`,
  );
  allTitles.add(title);
  allDescriptions.add(description);
  const canonical = attr(
    single(
      tag("link").filter((node) => attr(node, "rel") === "canonical"),
      `${path}: canonical`,
    ),
    "href",
  );
  assert.equal(new URL(canonical).href, new URL(path, origin).href, path);
  assert.equal(
    new URL(meta("property", "og:url")).href,
    new URL(path, origin).href,
    `${path}: OG URL`,
  );
  assert.equal(meta("property", "og:title"), title);
  assert.equal(meta("property", "og:description"), description);
  assert.equal(meta("name", "twitter:title"), title);
  assert.equal(meta("name", "twitter:description"), description);
  assert.equal(meta("name", "twitter:card"), "summary_large_image");
  allImages.add(meta("property", "og:image"));
  allImages.add(meta("name", "twitter:image"));
  assert.equal(meta("property", "og:image:width"), "1200");
  assert.equal(meta("property", "og:image:height"), "630");
  assert.equal(
    attr(
      single(
        tag("link").filter(
          (node) => attr(node, "type") === "application/rss+xml",
        ),
        `${path}: RSS discovery`,
      ),
      "href",
    ),
    `${origin}/rss.xml`,
  );
  const shouldIndex = indexable && path !== "/subscriptions";
  const robots = meta("name", "robots")
    .split(/[\s,]+/)
    .filter(Boolean);
  assert.ok(
    robots.includes(shouldIndex ? "index" : "noindex"),
    `${path}: robots metadata`,
  );
  if (shouldIndex)
    assert.equal(
      response.headers.get("x-robots-tag"),
      null,
      `${path}: canonical production header`,
    );
  else assertNoindex(response, path);
  const schema = tag("script")
    .filter((node) => attr(node, "type") === "application/ld+json")
    .flatMap((node) => JSON.parse(text(node)));
  if (path === "/") {
    for (const type of ["Person", "WebSite"])
      assert.ok(
        schema.some((entry) => entry["@type"] === type),
        `Home schema ${type}`,
      );
  } else {
    const crumb = schema.find((entry) => entry["@type"] === "BreadcrumbList");
    assert.ok(
      crumb?.itemListElement?.length >= 2,
      `${path}: breadcrumb schema`,
    );
    assert.equal(
      new URL(crumb.itemListElement.at(-1).item).href,
      new URL(path, origin).href,
    );
  }
  if (path === "/about")
    assert.ok(
      schema.some(
        (entry) =>
          entry["@type"] === "ProfilePage" &&
          entry.mainEntity?.["@type"] === "Person",
      ),
    );
  if (path.startsWith("/work/"))
    assert.ok(
      schema.some(
        (entry) =>
          entry["@type"] === "WebPage" &&
          entry.mainEntity?.["@type"] === "SoftwareSourceCode",
      ),
    );
  if (path.startsWith("/writing/")) {
    assert.equal(meta("property", "og:type"), "article");
    assert.ok(
      schema.some(
        (entry) =>
          entry["@type"] === "BlogPosting" &&
          entry.datePublished &&
          entry.author?.name &&
          entry.image?.url,
      ),
    );
  }
}

const sitemap = await get("/sitemap.xml");
assert.equal(sitemap.status, 200);
const xml = await sitemap.text();
const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gu)].map(
  (match) => match[1],
);
assert.deepEqual(
  new Set(locations),
  new Set(expected.map((path) => new URL(path, origin).href)),
);
assert.equal(
  locations.length,
  expected.length,
  "sitemap has no duplicate URLs",
);
const robotsTxt = await (await get("/robots.txt")).text();
if (indexable) {
  assert.match(robotsTxt, /Allow: \//);
  assert.match(robotsTxt, /Sitemap: https:\/\/jayantrohila\.com\/sitemap\.xml/);
} else {
  assert.match(robotsTxt, /Disallow: \//);
  assert.doesNotMatch(robotsTxt, /Sitemap:/);
}

for (const path of ["/", "/work", "/about"]) {
  assertNoindex(
    await get(path, "deployment-example.vercel.app"),
    `alias ${path}`,
  );
}
for (const path of [
  "/resume.pdf",
  "/subscriptions",
  "/mira-lab",
  "/api/newsletter",
]) {
  assertNoindex(await get(path), path);
}

for (const imageUrl of [...allImages, `${origin}/twitter-image`]) {
  const url = new URL(imageUrl);
  assert.equal(url.origin, origin, imageUrl);
  const response = await get(url.pathname + url.search);
  assert.equal(response.status, 200, imageUrl);
  assert.match(response.headers.get("content-type") ?? "", /^image\/png/);
  verifyPng(Buffer.from(await response.arrayBuffer()), imageUrl);
}

const manifest = await (await get("/manifest.webmanifest")).json();
assert.equal(manifest.start_url, "/");
for (const icon of manifest.icons) {
  const response = await get(icon.src);
  assert.equal(response.status, 200, icon.src);
  assert.match(response.headers.get("content-type") ?? "", /^image\/png/);
  const png = Buffer.from(await response.arrayBuffer());
  assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, icon.sizes);
}
for (const path of [
  "/favicon.ico",
  "/icon.png",
  "/apple-icon.png",
  "/rss.xml",
]) {
  assert.equal((await get(path)).status, 200, path);
}
assert.equal((await get("/work/unknown-project-for-seo-test")).status, 404);
assert.equal((await get("/writing/unknown-post-for-seo-test")).status, 404);
assert.equal(
  (await get("/og/project/unknown-project-for-seo-test")).status,
  404,
);
console.log(
  `SEO HTTP audit passed: ${expected.length} sitemap URLs, ${allTitles.size} unique page metadata records, ${allImages.size + 1} image endpoints, indexing ${indexable ? "enabled" : "disabled"}.`,
);
