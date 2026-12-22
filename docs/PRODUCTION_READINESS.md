# Production readiness

## Upgrade and cache policy

- Latest stable direct dependencies; Next.js 16.5, React 19.3, Fumadocs core 17 / MDX 16. The registry uses the official macro API with synchronous entries to preserve existing search, metadata and content behavior.
- Cache Components and partial prefetching are enabled. Public registry-derived footer is cached for a day; public analytics configuration is cached per deployment. Known project and writing routes remain prerendered. The public command search index is CDN-cached and fetched only on search intent, rather than serialized into every page.
- The only user-specific route, subscription management, has a private Suspense region and is never shared-cacheable. Its session token and email must never enter any cached value, analytics payload, or sitemap.
- A narrow Proxy validates exact registry slugs before a streaming response, redirects case/encoding aliases to canonical routes, and sends a hard 404 for unknown slugs.
- Link previews are request-time, allowlisted, size/time limited, and CDN-cacheable. Signup is POST-only and no-store.
- The legacy service worker is retired instead of caching stale app bundles or sensitive responses; offline UI indicates lost connectivity, not full offline browsing.

## UX and privacy

- Shared loading skeleton, custom 404, route and root error boundaries with retry, and browser connectivity hook.
- Compact consent UI offers equal access to essential-only and optional analytics, off until affirmative consent. Cookie settings remain accessible from the footer.
- Newsletter uses a private Google Sheet with a narrowly scoped server-side service account. The UI links to RSS and contact if storage is not configured. Email delivery and cross-device email confirmation remain separate features.
- CSP disallows unsafe-eval in production, limits network destinations and denies framing; camera, microphone, geolocation and payment permissions are disabled.

## Verification

Use `pnpm lint`, `pnpm test`, `pnpm run types:check`, `pnpm audit`, `pnpm build`, then start a production server and run `pnpm verify:hardening http://127.0.0.1:3018` and `pnpm verify:seo http://127.0.0.1:3018`. CI runs these checks. For a production-indexable test build, set `SITE_INDEXING_ENABLED=true`, and add `--indexable` to the SEO verification.

### Verified results (2026-12-22)

- Latest registry query: no outdated direct dependencies. pnpm 12.30.1; frozen install succeeds. npm audit: 0 known vulnerabilities (baseline 10).
- Lint, typecheck, content validation and eight unit tests pass. Cache-enabled build produces 125 generated routes.
- HTTP hardening audit passes: actual 404 status for missing static and dynamic routes; canonical redirects; public cache headers; private subscription responses; API guards; no Google scripts before consent.
- SEO HTTP audit validates 54 sitemap URLs, 55 metadata records and 55 image endpoints in indexing-enabled mode.
- Fresh isolated Chrome desktop/light and mobile/dark tests pass: compact consent, 1,016 indexed search entries, article navigation, offline/online behavior, and custom 404; no uncaught browser errors.
- Initial homepage HTML decreased from 1,073,047 bytes to approximately 630 KB before transfer compression; full search is preserved in its on-demand 404 KB public index.
- Local mobile Lighthouse: performance 90, accessibility 100, best practices 100, agentic browsing 100, CLS 0; simulated LCP 3.6s. Local SEO score 69 reflects intentionally non-indexable localhost; canonical production metadata passes the HTTP audit. Recheck PageSpeed Insights and Rich Results on the public deployment after release.
- The deployed previous release (merge aceb217) was separately observed to send consented GA4 requests with 204 responses; GA4 Realtime showed a user and page_view/scroll_depth events. Google Search Console sitemap processing remains asynchronous.

### Responsive and newsletter follow-up

- 275 viewport checks across 55 page routes at 320, 390, 768, 820 and 1440px found no document-level horizontal overflow; fixed CTA label clipping, footer label wrapping, page-title allocation, touch search close, and 44px article table-of-contents controls. Final mobile/tablet interactions passed.
- Live private Google Sheets service-account test covered concurrent signup, token isolation, unsubscribe and authenticated resubscribe. Synthetic test data was removed. Vercel production-only server configuration is ready.
- Comprehensive Lighthouse audit logs cover all 54 canonical sitemap routes on desktop and mobile; artifacts are kept outside Git, and the audit CLI is in scripts/verify-lighthouse.mjs.
