import assert from "node:assert/strict";
import { parse } from "parse5";

const origin = process.argv[2] ?? "http://127.0.0.1:3018";
const get = (path, options = {}) =>
  fetch(origin + path, { redirect: "manual", ...options });
const all = (node, fn) => [
  ...(fn(node) ? [node] : []),
  ...(node.childNodes ?? []).flatMap((child) => all(child, fn)),
];
const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value;
const text = (node) => node.value ?? (node.childNodes ?? []).map(text).join("");

for (const path of [
  "/not-a-real-page",
  "/work/not-a-real-project",
  "/writing/not-a-real-article",
]) {
  const response = await get(path);
  assert.equal(response.status, 404, path);
  const html = parse(await response.text());
  assert.ok(
    all(html, (n) => n.tagName === "h1").some((n) =>
      text(n).includes("Page not found"),
    ),
    `${path} custom 404`,
  );
  assert.ok(
    all(html, (n) => n.tagName === "meta" && attr(n, "name") === "robots").some(
      (n) => attr(n, "content")?.includes("noindex"),
    ),
    `${path} noindex`,
  );
}

const caseAlias = await get("/work/Loftlancer");
assert.equal(caseAlias.status, 308, "case alias redirects");
assert.equal(
  new URL(caseAlias.headers.get("location"), origin).pathname,
  "/work/loftlancer",
);
const valid = await get("/work/loftlancer");
assert.equal(
  valid.status,
  200,
  "canonical route unaffected by invalid variant",
);

const home = await get("/");
assert.equal(home.status, 200);
const csp = home.headers.get("content-security-policy") ?? "";
assert.match(csp, /frame-ancestors 'none'/);
assert.doesNotMatch(csp, /'unsafe-eval'/);
assert.equal(home.headers.get("x-content-type-options"), "nosniff");
assert.match(home.headers.get("permissions-policy") ?? "", /camera=\(\)/);
const html = parse(await home.text());
assert.equal(
  all(
    html,
    (n) =>
      n.tagName === "script" &&
      /googletagmanager|google-analytics/.test(attr(n, "src") ?? ""),
  ).length,
  0,
  "no analytics scripts before consent",
);
assert.notEqual(
  home.headers.get("cache-control")?.includes("no-store"),
  true,
  "static public shell is cacheable",
);

const subscription = await get("/subscriptions");
assert.equal(subscription.status, 200);
assert.match(
  subscription.headers.get("cache-control") ?? "",
  /private.*no-store|no-store.*private/,
);
const newsletter = await get("/api/newsletter", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: "{}",
});
assert.equal(newsletter.status, 503, "no backend: no false confirmation");
assert.match(newsletter.headers.get("cache-control") ?? "", /no-store/);
const rejected = await get("/api/link-preview?href=https%3A%2F%2F127.0.0.1");
assert.equal(rejected.status, 404, "private preview is rejected");
const asset = await get("/api/link-preview?href=%2Fwork&asset=invalid");
assert.equal(asset.status, 400, "invalid asset rejected before fetch");
const preview = await get("/api/link-preview?href=%2Fwork");
assert.equal(preview.status, 200);
assert.match(preview.headers.get("cache-control") ?? "", /s-maxage=300/);
assert.equal((await get("/rss.xml")).status, 200);
const index = await get("/api/search-index");
assert.equal(index.status, 200);
assert.match(index.headers.get("cache-control") ?? "", /s-maxage=86400/);
const search = await index.json();
assert.ok(
  search.length > 100 &&
    search.some((entry) => entry.href === "/work/loftlancer"),
  "complete search registry",
);

console.log(
  "Production hardening HTTP audit passed: true 404s, canonical redirects, security, caching, consent, private subscriptions, API guards.",
);
