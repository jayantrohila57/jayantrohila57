# SEO and discovery

The registry drives the Next.js App Router metadata and indexable route set. No extra content surface or external account is required.

| Surface | Implementation |
| --- | --- |
| Metadata | `src/config/metadata.ts`: canonical metadata base, consistent author/publisher, unique route titles and descriptions, RSS discovery, social tags and optional verification |
| Static page copy | `src/data/registry/page-seo.ts` supplies all static pages, and excludes subscription management from discovery |
| Project/article metadata | MDX project and writing records generate canonical metadata, publication dates (when known), article tags and distinct share cards |
| Social image files | `src/app/opengraph-image.tsx`, `twitter-image.tsx`: 1200×630, first-party avatar and branding |
| Per-route social images | `/og/page/[slug]`, `/og/project/[slug]`, `/og/writing/[slug]`: stable generated PNG URLs, pre-rendered from registry data |
| Icons + manifest | Real `favicon.ico` (32 & 48 px), `icon.png`, `apple-icon.png`, `manifest.webmanifest` with 192/512 px icons and theme colors; no fake offline capability |
| Sitemap | `src/app/sitemap.ts`: public canonical pages, projects and articles; date fields from source dates, no fabricated last-modified times |
| Robots | `src/app/robots.ts`, shared `isIndexingEnabled` and response headers in `next.config.mjs` |
| Structured data | Escaped JSON-LD: Person and WebSite on Home, ProfilePage on About, BreadcrumbList matching visible breadcrumb, project WebPage/SoftwareSourceCode, BlogPosting per writing detail |
| Viewport | Responsive width, accessible browser zoom, light/dark browser color hints |

## Release and indexing safety

- Local development and production builds default to **noindex, nofollow**. Preview deployments always stay noindex even if accidentally supplied the opt-in variable.
- To enable search indexing when the new site is approved for release, set `SITE_INDEXING_ENABLED=true` **only in the Vercel Production environment**. On Vercel, `VERCEL_ENV=production` and production build mode are also required; self-hosted production supports the same opt-in.
- Production noncanonical hosts (including deployment aliases) are additionally marked noindex by the response header, while canonical links point to `https://jayantrohila.com`.
- `/subscriptions`, `/mira-lab`, private API paths and the PDF résumé remain excluded. Robots does not disallow intentionally noindexed canonical-production paths, so a crawler can actually read the noindex header. Noindex is not a confidentiality or access-control mechanism.
- `GOOGLE_SITE_VERIFICATION` or `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: optional Search Console ownership tag. `YANDEX_SITE_VERIFICATION` or `NEXT_PUBLIC_YANDEX_VERIFICATION`: optional equivalent Yandex tag. Invalid placeholders are ignored. Do not commit real values.
- Do not submit the new sitemap or request indexing until the canonical production website is approved, deployed, and robots allow indexing. Check the property in Google Search Console, run URL Inspection for home/project/article, submit `https://jayantrohila.com/sitemap.xml`, and monitor indexing. Existing verified domain ownership can be maintained without creating a new property. Search engine indexing and rich results are not guaranteed.
- Google Analytics and Tag Manager are separate from Search Console verification; see the analytics configuration documentation.

## Validation

Build and start a temporary local production server, leaving the regular development port untouched:

```sh
pnpm build
pnpm start --hostname 127.0.0.1 --port 3033
# another terminal
node scripts/verify-seo.mjs http://127.0.0.1:3033
```

To verify the canonical production policy locally, build with `SITE_INDEXING_ENABLED=true VERCEL_ENV=production pnpm build`, start the local server using the same environment and run the smoke test with `--indexable`. The script sends canonical and noncanonical Host headers to localhost only, verifies each page title/description/canonical/robots/social metadata, schemas, sitemap, images, manifest, icons, RSS and 404 behavior. This is not a deployment or Search Console submission.

References: [Next.js Metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [Next.js Metadata file conventions](https://nextjs.org/docs/app/api-reference/file-conventions/metadata), [Next.js JSON-LD](https://nextjs.org/docs/app/guides/json-ld), [Google Search Central robots meta / X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), [Google profile markup](https://developers.google.com/search/docs/appearance/structured-data/profile-page), [Google article markup](https://developers.google.com/search/docs/appearance/structured-data/article).
