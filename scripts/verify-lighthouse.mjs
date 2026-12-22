/**
 * Lighthouse local production audit.
 * Run only after next build + next start are ready, on otherwise idle hardware.
 * Audit only canonical sitemap URLs, serially, once per standard form factor.
 *
 * node scripts/verify-lighthouse.mjs --base-url http://127.0.0.1:3017 \
 *   --artifacts-dir "/private/report/lighthouse-raw" \
 *   --summary-dir "/private/report/lighthouse-summary"
 * Optional: --lighthouse-bin /path/to/lighthouse --page / (smoke test).
 */
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";

const LIGHTHOUSE_VERSION = "13.9.1";
const CANONICAL_ORIGIN = "https://jayantrohila.com";
const { values } = parseArgs({
  options: {
    "base-url": { type: "string", default: "http://127.0.0.1:3017" },
    "artifacts-dir": { type: "string" },
    "summary-dir": { type: "string" },
    "lighthouse-bin": { type: "string" },
    "expected-pages": { type: "string", default: "54" },
    page: { type: "string", multiple: true },
  },
});
assert(values["artifacts-dir"], "--artifacts-dir is required (outside repo)");
assert(values["summary-dir"], "--summary-dir is required (outside repo)");
const base = new URL(values["base-url"]);
assert(
  base.protocol === "http:" &&
    ["127.0.0.1", "localhost"].includes(base.hostname) &&
    base.pathname === "/" &&
    !base.username &&
    !base.password &&
    !base.search &&
    !base.hash,
  "Only local production origins are supported",
);
const artifactDir = resolve(values["artifacts-dir"]);
const summaryDir = resolve(values["summary-dir"]);
const repo = process.cwd();
for (const directory of [artifactDir, summaryDir]) {
  assert(
    directory !== repo && !directory.startsWith(`${repo}/`),
    "Do not write audit reports into the tracked source",
  );
  assert(!existsSync(directory), `New report directory required: ${directory}`);
  mkdirSync(directory, { recursive: true, mode: 0o700 });
}
assert(artifactDir !== summaryDir, "Use distinct raw and summary directories");

const expected = Number(values["expected-pages"]);
assert(
  Number.isInteger(expected) && expected > 0,
  "Invalid expected page count",
);
const lighthouse = values["lighthouse-bin"] ?? "pnpm";
const prefix = values["lighthouse-bin"]
  ? []
  : ["dlx", `lighthouse@${LIGHTHOUSE_VERSION}`];
const verifyVersion = spawnSync(lighthouse, [...prefix, "--version"], {
  encoding: "utf8",
  timeout: 120_000,
});
assert.equal(
  verifyVersion.status,
  0,
  `Lighthouse version check failed: ${verifyVersion.stderr}`,
);
assert.match(
  verifyVersion.stdout,
  /(?:^|\s)13\.9\.1(?:\s|$)/u,
  "Lighthouse version must be 13.9.1",
);

const sha = (content) => createHash("sha256").update(content).digest("hex");
const buildId = () => readFileSync(".next/BUILD_ID", "utf8").trim();
const initialBuild = buildId();
const git = (args) =>
  spawnSync("git", args, { encoding: "utf8" }).stdout?.trim() || "unknown";

const sitemapResponse = await fetch(new URL("/sitemap.xml", base), {
  signal: AbortSignal.timeout(15_000),
  redirect: "error",
});
assert.equal(sitemapResponse.status, 200, "Expected production sitemap");
const sitemapXml = await sitemapResponse.text();
const paths = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => {
  const url = new URL(match[1].replaceAll("&amp;", "&"));
  assert.equal(
    url.origin,
    CANONICAL_ORIGIN,
    "Unexpected noncanonical sitemap origin",
  );
  assert(!url.search && !url.hash, "Unexpected noncanonical sitemap URL");
  return url.pathname;
});
assert.equal(
  paths.length,
  expected,
  "Sitemap must contain every expected canonical page",
);
assert.equal(new Set(paths).size, expected, "Duplicate sitemap URL");
const selected = values.page ?? paths;
assert.equal(
  new Set(selected).size,
  selected.length,
  "Duplicate page selection",
);
assert(
  selected.every((path) => paths.includes(path)),
  "--page must be in sitemap",
);
const plans = selected.flatMap((path) =>
  ["desktop", "mobile"].map((device) => ({ path, device })),
);
const probe = await fetch(new URL("/", base), {
  signal: AbortSignal.timeout(15_000),
  redirect: "error",
});
assert.equal(
  probe.status,
  200,
  "The local production homepage must be reachable",
);
const robotsResponse = await fetch(new URL("/robots.txt", base), {
  signal: AbortSignal.timeout(15_000),
  redirect: "error",
});
const metadata = {
  lighthouseVersion: LIGHTHOUSE_VERSION,
  startedAt: new Date().toISOString(),
  origin: base.origin,
  canonicalOrigin: CANONICAL_ORIGIN,
  branch: git(["branch", "--show-current"]),
  commit: git(["rev-parse", "HEAD"]),
  dirty: git(["status", "--porcelain"]) !== "unknown",
  buildId: initialBuild,
  sitemapSha256: sha(sitemapXml),
  sitemapPageCount: paths.length,
  selectedPageCount: selected.length,
  selected,
  measurementsPlanned: plans.length,
  localhostRobotsHeader: probe.headers.get("x-robots-tag"),
  robots: await robotsResponse.text(),
  method:
    "Sequential isolated headless Chrome launches; Lighthouse standard desktop preset and default mobile configuration; original unadjusted category scores. Simulated lab metrics, not field data.",
};
writeFileSync(
  resolve(artifactDir, "run-metadata.json"),
  JSON.stringify(metadata, null, 2),
  { mode: 0o600 },
);
writeFileSync(resolve(artifactDir, "sitemap.xml"), sitemapXml, { mode: 0o600 });
const results = [];
const auditList = [
  "largest-contentful-paint",
  "cumulative-layout-shift",
  "total-blocking-time",
  "first-contentful-paint",
  "speed-index",
];
const categoryList = [
  "performance",
  "accessibility",
  "best-practices",
  "seo",
  "agentic-browsing",
];
function formatNumber(value, digits = 0) {
  return typeof value === "number" && Number.isFinite(value)
    ? Number(value.toFixed(digits))
    : null;
}
function metric(report, id, digits = 0) {
  return formatNumber(report?.audits?.[id]?.numericValue, digits);
}
function score(report, category) {
  const raw = report?.categories?.[category]?.score;
  return typeof raw === "number" ? Math.round(raw * 100) : null;
}
function csv(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}
function safeText(value) {
  return String(value ?? "—")
    .replaceAll("|", "\\|")
    .replaceAll("\n", " ");
}
const columns = [
  "path",
  "device",
  "status",
  "performance",
  "accessibility",
  "bestPractices",
  "seo",
  "agenticBrowsing",
  "lcpMs",
  "cls",
  "tbtMs",
  "fcpMs",
  "speedIndexMs",
  "crawlable",
  "consoleErrors",
  "failedAudits",
  "auditErrors",
  "warnings",
  "runtimeError",
  "elapsedSeconds",
  "attempt",
  "rawFile",
];
function reportProgress() {
  const now = new Date().toISOString();
  const complete = results.filter((row) => row.status === "ok");
  const rows = [
    ...[columns.join(",")],
    ...results.map((row) => columns.map((key) => csv(row[key])).join(",")),
  ];
  writeFileSync(resolve(summaryDir, "summary.csv"), `${rows.join("\n")}\n`, {
    mode: 0o600,
  });
  writeFileSync(
    resolve(summaryDir, "summary.json"),
    JSON.stringify({ metadata, updatedAt: now, results }, null, 2),
    { mode: 0o600 },
  );
  const out = [
    "# Portfolio Lighthouse audit",
    "",
    `Updated: ${now} · ${results.length}/${plans.length} measurements attempted · ${complete.length} valid`,
    "",
    `- Checkout: ${metadata.branch}, commit \`${metadata.commit}\`, ${metadata.dirty ? "uncommitted changes present" : "clean working tree"}, build \`${initialBuild}\``,
    `- Local origin: ${base.origin} · canonical sitemap: ${paths.length} pages · selected: ${selected.length}`,
    `- Lighthouse: ${LIGHTHOUSE_VERSION}; ${metadata.method}`,
    `- Local X-Robots-Tag: ${metadata.localhostRobotsHeader ?? "not present"}`,
    "- Local preview intentionally prevents indexing; the SEO score includes real crawlability/robots findings from localhost. Do not interpret it as production indexability, do not add back points, and do not compare localhost timings with field Core Web Vitals.",
    "- LCP, FCP, TBT and Speed Index are milliseconds. CLS is unitless. Scores are rounded to Lighthouse’s standard 0–100 scale. A dash is an unavailable result, not zero. No successful run is repeated to improve its score.",
    "- Raw JSON files and logs are retained in the paired private artifact directory, identified by the JSON/CSV rawFile field.",
    "",
    "## Device summary",
    "",
    "| Device | Valid | Performance min/median/max | Accessibility min | Best practices min | SEO min | Agentic min | LCP > 2500ms | CLS > .1 | TBT > 200ms |",
    "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
  ];
  for (const device of ["desktop", "mobile"]) {
    const subset = complete.filter((row) => row.device === device);
    const nums = (key) =>
      subset
        .map((row) => row[key])
        .filter((value) => typeof value === "number")
        .sort((a, b) => a - b);
    const min = (key) => nums(key)[0] ?? "—";
    const performance = nums("performance");
    const median = performance.length
      ? (performance[Math.floor((performance.length - 1) / 2)] +
          performance[Math.floor(performance.length / 2)]) /
        2
      : "—";
    out.push(
      `| ${device} | ${subset.length} | ${performance[0] ?? "—"}/${median}/${performance.at(-1) ?? "—"} | ${min("accessibility")} | ${min("bestPractices")} | ${min("seo")} | ${min("agenticBrowsing")} | ${subset.filter((row) => row.lcpMs > 2500).length} | ${subset.filter((row) => row.cls > 0.1).length} | ${subset.filter((row) => row.tbtMs > 200).length} |`,
    );
  }
  out.push(
    "",
    "## All page results",
    "",
    "| Page | Device | Performance | Accessibility | Best practices | SEO | Agentic | LCP ms | CLS | TBT ms | Status / error |",
    "|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|",
    ...results.map(
      (row) =>
        `| ${[row.path, row.device, row.performance, row.accessibility, row.bestPractices, row.seo, row.agenticBrowsing, row.lcpMs, row.cls, row.tbtMs, row.status === "ok" ? "OK" : row.runtimeError || row.status].map(safeText).join(" | ")} |`,
    ),
    "",
    "See summary.csv for all metrics, failed audit IDs, warnings, errors, and links to raw reports.",
  );
  writeFileSync(resolve(summaryDir, "README.md"), `${out.join("\n")}\n`, {
    mode: 0o600,
  });
}
async function runAudit(plan, index, attempt) {
  assert.equal(
    buildId(),
    initialBuild,
    "Build changed mid-audit; refuse to mix measurements",
  );
  const label =
    plan.path === "/" ? "home" : plan.path.slice(1).replaceAll("/", "--");
  const stem = `${String(index + 1).padStart(3, "0")}-${label}-${plan.device}-attempt${attempt}`;
  const rawFile = `${stem}.json`;
  const logFile = resolve(artifactDir, `${stem}.log`);
  const rawPath = resolve(artifactDir, rawFile);
  const url = new URL(plan.path, base).href;
  const flags = [
    url,
    "--quiet",
    "--output=json",
    `--output-path=${rawPath}`,
    "--chrome-flags=--headless=new --no-first-run --no-default-browser-check",
    ...(plan.device === "desktop" ? ["--preset=desktop"] : []),
  ];
  const started = performance.now();
  const execution = await new Promise((done) => {
    let log = "";
    let timedOut = false;
    const child = spawn(lighthouse, [...prefix, ...flags], {
      stdio: ["ignore", "pipe", "pipe"],
    });
    child.stdout.on("data", (data) => {
      log += data.toString();
    });
    child.stderr.on("data", (data) => {
      log += data.toString();
    });
    child.on("error", (error) => {
      log += `\n${error.message}`;
    });
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGTERM");
    }, 120_000);
    child.on("close", (code, signal) => {
      clearTimeout(timer);
      writeFileSync(logFile, log, { mode: 0o600 });
      done({ code, signal, timedOut });
    });
  });
  let report;
  let error = "";
  try {
    report = JSON.parse(readFileSync(rawPath, "utf8"));
    if (report.runtimeError)
      error = [report.runtimeError.code, report.runtimeError.message]
        .filter(Boolean)
        .join(": ");
    if (!error && report.lighthouseVersion !== LIGHTHOUSE_VERSION)
      error = "Unexpected Lighthouse version";
    if (!error && report.configSettings?.formFactor !== plan.device)
      error = "Incorrect device configuration";
    if (!error && report.finalDisplayedUrl !== url)
      error = `Unexpected final URL: ${report.finalDisplayedUrl}`;
    if (!error && report.audits?.["http-status-code"]?.score !== 1)
      error = "Unsuccessful HTTP status";
    if (
      !error &&
      [...categoryList].some((category) => score(report, category) === null)
    )
      error = "Missing Lighthouse category score";
    if (!error && [...auditList].some((id) => metric(report, id) === null))
      error = "Missing Lighthouse metric";
  } catch (exception) {
    error = `Invalid or absent Lighthouse JSON: ${exception.message}`;
  }
  if (execution.timedOut) error = "Lighthouse timed out";
  else if (execution.code !== 0 && !error)
    error = `Lighthouse exit ${execution.code ?? execution.signal}`;
  const valid = !error;
  const audits = Object.values(report?.audits ?? {});
  const row = {
    ...plan,
    status: valid ? "ok" : "error",
    performance: valid ? score(report, "performance") : null,
    accessibility: valid ? score(report, "accessibility") : null,
    bestPractices: valid ? score(report, "best-practices") : null,
    seo: valid ? score(report, "seo") : null,
    agenticBrowsing: valid ? score(report, "agentic-browsing") : null,
    lcpMs: valid ? metric(report, "largest-contentful-paint") : null,
    cls: valid ? metric(report, "cumulative-layout-shift", 4) : null,
    tbtMs: valid ? metric(report, "total-blocking-time") : null,
    fcpMs: valid ? metric(report, "first-contentful-paint") : null,
    speedIndexMs: valid ? metric(report, "speed-index") : null,
    crawlable: report?.audits?.["is-crawlable"]?.score === 1,
    consoleErrors:
      report?.audits?.["errors-in-console"]?.details?.items?.length ?? 0,
    failedAudits: audits
      .filter((audit) => audit.score === 0)
      .map((audit) => audit.id)
      .join(";"),
    auditErrors: audits
      .filter(
        (audit) => audit.scoreDisplayMode === "error" || audit.errorMessage,
      )
      .map((audit) => `${audit.id}: ${audit.errorMessage ?? "error"}`)
      .join(";"),
    warnings: (report?.runWarnings ?? []).join(";"),
    runtimeError: error,
    elapsedSeconds: Math.round((performance.now() - started) / 100) / 10,
    attempt,
    rawFile: existsSync(rawPath) ? rawFile : "",
  };
  writeFileSync(
    resolve(artifactDir, `${stem}.result.json`),
    JSON.stringify(row, null, 2),
    { mode: 0o600 },
  );
  return row;
}
console.log(
  `Found ${paths.length} sitemap pages; auditing ${plans.length} desktop/mobile measurements; build ${initialBuild}; Lighthouse ${LIGHTHOUSE_VERSION}`,
);
reportProgress();
const overallStart = performance.now();
for (const [index, plan] of plans.entries()) {
  let result = await runAudit(plan, index, 1);
  if (result.status !== "ok") {
    console.warn(
      `Execution failure at ${plan.path} ${plan.device}: ${result.runtimeError}; retrying once (both attempts saved)`,
    );
    const firstError = result.runtimeError;
    result = await runAudit(plan, index, 2);
    result.warnings = [`Prior attempt failed: ${firstError}`, result.warnings]
      .filter(Boolean)
      .join(";");
  }
  results.push(result);
  reportProgress();
  const seconds = Math.round((performance.now() - overallStart) / 1_000);
  const estimate = Math.round(
    (seconds / results.length) * (plans.length - results.length),
  );
  console.log(
    `[${results.length}/${plans.length}] ${plan.device.padEnd(7)} ${plan.path}  ${result.status === "ok" ? `P=${result.performance} A=${result.accessibility} BP=${result.bestPractices} SEO=${result.seo} Agentic=${result.agenticBrowsing} LCP=${result.lcpMs}ms` : result.runtimeError}  elapsed=${seconds}s ETA=${estimate}s`,
  );
}
assert.equal(buildId(), initialBuild, "Build changed at end of audit");
const failures = results.filter((row) => row.status !== "ok");
console.log(
  `Completed ${results.length}/${plans.length}; ${failures.length} failed after retry. Summary: ${summaryDir}`,
);
process.exitCode = failures.length ? 1 : 0;
