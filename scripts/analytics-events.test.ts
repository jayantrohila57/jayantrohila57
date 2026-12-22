import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type AnalyticsCatalog,
  buildAnalyticsPayload,
  eventFromHref,
  normalizePortfolioEvent,
  publicExternalTarget,
  publicFragment,
  publicPagePath,
  reachedScrollMilestones,
  safeContext,
  safeReferrer,
} from "../src/lib/analytics/events";

const origin = "https://jayantrohila.com";
const catalog: AnalyticsCatalog = {
  pageTitles: {
    "/": "Home",
    "/work": "Projects",
    "/work/portcn": "Portcn",
    "/contact": "Contact",
  },
  internalTargets: ["/work/portcn#system-architecture"],
  contactTargets: { "https://www.linkedin.com/in/jayant-rohila/": "linkedin" },
  sharedFragments: ["footer", "overview", "footer-zone-directory"],
  externalTargets: [
    "https://github.com/jayantrohila57/portcn",
    "https://www.linkedin.com/in/jayant-rohila/",
  ],
  navigationTargets: ["/work", "mobile_menu"],
};
const resolve = (href: string, path = "/work/portcn") =>
  eventFromHref(href, path, origin, catalog, "content");

test("only exact known public routes; no private or guessed content slug", () => {
  assert.equal(publicPagePath("/work/portcn", catalog), "/work/portcn");
  assert.equal(publicPagePath("/work/portcn/", catalog), "/work/portcn");
  for (const path of [
    "/work/user-secret",
    "/subscriptions",
    "/mira-lab",
    "/api/newsletter",
    "/work?search=secret",
    "/work#secret",
    "//work",
    "https://evil.test/x",
    "/constructor",
  ]) {
    assert.equal(publicPagePath(path, catalog), null, path);
  }
});

test("internal links retain only known fragment and discard query or unknown fragment values", () => {
  assert.deepEqual(
    resolve("/work/portcn?email=private@example.test#system-architecture"),
    {
      name: "link_click",
      type: "section",
      target: "/work/portcn#system-architecture",
      context: "content",
    },
  );
  assert.equal(
    resolve("#system-architecture")?.target,
    "/work/portcn#system-architecture",
  );
  assert.equal(
    resolve("/work/portcn?secret=guest#unknown-private-value")?.target,
    "/work/portcn",
  );
  assert.equal(
    publicFragment("/work/portcn", "#footer", catalog),
    "/work/portcn#footer",
  );
  assert.equal(publicFragment("/work/portcn", "%ZZ", catalog), null);
  assert.equal(resolve("/subscriptions?token=secret"), null);
});

test("known external paths strip query/hash; unknown paths and origins cannot become events", () => {
  const publicLink = "https://github.com/jayantrohila57/portcn";
  assert.equal(
    resolve(`${publicLink}?search=private@example.test#private-heading`)
      ?.target,
    publicLink,
  );
  assert.equal(
    resolve("https://github.com/jayantrohila57/private-repository"),
    null,
  );
  assert.equal(resolve("https://unknown.invalid/visitor-secret"), null);
  assert.equal(
    publicExternalTarget(
      "https://name:password@github.com/jayantrohila57/portcn",
    ),
    null,
  );
  assert.equal(
    publicExternalTarget("https://github.com:444/jayantrohila57/portcn"),
    null,
  );
});

test("contact clicks report methods without addresses, numbers or messages", () => {
  for (const [href, method] of [
    ["mailto:private@example.test?body=visitor-text", "email"],
    ["tel:+11111111111", "phone"],
    ["https://wa.me/11111111111?text=visitor", "whatsapp"],
    ["https://api.whatsapp.com/send?phone=11111111111", "whatsapp"],
  ] as const) {
    const result = resolve(href);
    assert.deepEqual(result, {
      name: "contact_click",
      type: "contact",
      target: method,
      context: "content",
    });
    assert.doesNotMatch(JSON.stringify(result), /private|11111111111|visitor/);
  }
  assert.equal(publicExternalTarget("https://wa.me/11111111111"), null);
  const linked = eventFromHref(
    "https://www.linkedin.com/in/jayant-rohila/",
    "/contact",
    origin,
    catalog,
    "content",
  );
  assert.equal(linked?.target, "linkedin");
  assert.equal(
    resolve("https://github.com/jayantrohila57/portcn", "/contact")?.name,
    "link_click",
  );
  assert.equal(resolve("/resume.pdf?private=value")?.name, "resume_download");
});

test("command search captures result only; conversions remain conversion events", () => {
  const selected = normalizePortfolioEvent(
    { name: "search_result_select", href: "/work/portcn?query=secret" },
    "/work",
    origin,
    catalog,
  );
  assert.deepEqual(selected, [
    {
      name: "search_result_select",
      type: "internal",
      target: "/work/portcn",
      context: "command_search",
    },
  ]);
  const conversion = normalizePortfolioEvent(
    { name: "search_result_select", href: "mailto:private@example.test" },
    "/work",
    origin,
    catalog,
  );
  assert.deepEqual(
    conversion.map((event) => [event.name, event.target]),
    [
      ["search_result_select", "email"],
      ["contact_click", "email"],
    ],
  );
  assert.deepEqual(
    normalizePortfolioEvent(
      { name: "anchor_copy", id: "arbitrary-private-slug", context: "content" },
      "/work",
      origin,
      catalog,
    ),
    [],
  );
  assert.deepEqual(
    normalizePortfolioEvent(
      {
        name: "navigation_toggle",
        target: "/arbitrary-menu",
        action: "open",
        context: "desktop_nav",
      },
      "/work",
      origin,
      catalog,
    ),
    [],
  );
  assert.equal(safeContext("private visitor name"), "content");
});

test("every event contains exactly common keys and clears stale scroll_depth", () => {
  const scroll = buildAnalyticsPayload(
    {
      name: "scroll_depth",
      type: "scroll",
      target: "page",
      context: "content",
      scrollDepth: 50,
    },
    "/work/portcn",
    origin,
    "https://search.example/private?q=secret",
    catalog,
  );
  const click = buildAnalyticsPayload(
    {
      name: "contact_click",
      type: "contact",
      target: "email",
      context: "footer",
    },
    "/work/portcn",
    origin,
    "",
    catalog,
  );
  assert.ok(scroll && click);
  assert.deepEqual(
    Object.keys(click).sort(),
    [
      "page_location",
      "page_referrer",
      "page_title",
      "interaction_type",
      "interaction_target",
      "interaction_context",
      "scroll_depth",
    ].sort(),
  );
  assert.equal(scroll.scroll_depth, 50);
  assert.equal(scroll.page_referrer, "https://search.example");
  assert.equal(click.scroll_depth, null);
  assert.equal(click.page_location, `${origin}/work/portcn`);
  assert.equal(click.page_title, "Portcn");
  assert.equal(
    safeReferrer(
      `${origin}/work?private=secret#hidden`,
      origin,
      origin,
      catalog,
    ),
    `${origin}/work`,
  );
  assert.equal(
    safeReferrer(
      `${origin}/subscriptions?token=secret`,
      origin,
      origin,
      catalog,
    ),
    "",
  );
  assert.equal(
    safeReferrer("javascript:alert(1)", origin, origin, catalog),
    "",
  );
});

test("scroll milestones deduplicate per page and never emit for unscrollable content", () => {
  assert.deepEqual(reachedScrollMilestones(510, 1000, new Set()), [25, 50]);
  assert.deepEqual(
    reachedScrollMilestones(999, 1000, new Set([25, 50])),
    [75, 90, 100],
  );
  assert.deepEqual(
    reachedScrollMilestones(1000, 1000, new Set([25, 50, 75, 90, 100])),
    [],
  );
  assert.deepEqual(reachedScrollMilestones(0, 0, new Set()), []);
});
