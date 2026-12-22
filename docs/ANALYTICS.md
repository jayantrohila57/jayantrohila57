# Portfolio analytics

## Production configuration

Reuse the portfolio project's existing public Vercel variables rather than hardcoding identifiers. Only Google measurement IDs/container IDs are safe to expose as browser configuration; API keys, GitHub access tokens and Measurement Protocol secrets must never use NEXT_PUBLIC_.

- NEXT_PUBLIC_GA_ID: GA4 web stream measurement ID. Existing Vercel variable; match the Search Console/GA property for https://jayantrohila.com.
- SITE_ANALYTICS_ENABLED: optional server-side override, set to true in production to enable consent-gated analytics, or false to disable. Leave unset to use the legacy flag.
- NEXT_PUBLIC_ENABLE_ANALYTICS: set to true for measurement; false disables it. If unset, a configured public measurement ID is sufficient.
- NEXT_PUBLIC_GTM_ID: optional. Setting this selects Google Tag Manager instead of directly loading GA4. Do not enable the container until the tag and events below are configured and the container is published.
- NEXT_PUBLIC_VERCEL_ANALYTICS: set to true only if Web Analytics is enabled on this project and you want it in addition to GA4.
- NEXT_PUBLIC_ANALYTICS_DEBUG: local loopback-only test mode; exercises consent and the data layer without requesting remote analytics scripts. Never enable on a real deployment.

Tracking is limited to the canonical HTTPS production host. Preview, aliases and local development do not pollute the production property. On a self-hosted production build, the explicit SITE_INDEXING_ENABLED flag also enables this canonical-host restriction.

## Consent and privacy

Basic consent mode: no Google tag or Vercel Analytics script until visitors allow optional analytics. Advertising consent is always denied; Google signals and personalized ad signals are disabled. The preference is stored locally and can be changed from Cookie settings in the footer. Withdrawing consent reloads the document to stop previously loaded tracking and clears accessible GA cookies.

Only exact, known public page paths are reported; page_location excludes query and hash. Link targets optionally retain a known public section fragment. External link targets are restricted to reviewed public URLs from the registry, and only their HTTPS origin and path are sent (never query or hash). Referrers are reduced to an external origin or preceding known internal public path. Contact methods are generic names, never addresses or numbers. Never pass a visitor’s typed text, newsletter form values, search terms, count or query, private paths, arbitrary URLs, contact URL parameters or other visitor-provided values to analytics.

## GA4 and Tag Manager

The existing GA4 web stream is for jayantrohila.com. Enhanced measurement was off at audit; keep history-based page views and automatic form/outbound interactions off because the app sends curated data. In direct mode the Google tag uses send_page_view=false and explicit page_view events for pathname changes. No duplicate GA and GTM snippets.

If a dedicated web container is created in Google Tag Manager, configure a Google tag with the verified GA4 measurement ID, send_page_view=false, allow_google_signals=false and allow_ad_personalization_signals=false. Use the native Google tag/GA4 Event templates with Analytics storage consent checks. Do not deploy ad tags, custom HTML tags or a noscript iframe. The website loads the container only after consent. Preview and verify these data-layer events before publishing the container:

### Unified event schema

Both integrations send the **same unprefixed event names**. For every GTM event, push the six common fields below and a seventh optional field: `scroll_depth` is a number on scroll events, and **null on every other event** to clear any previous persisted Data Layer Variable. In direct GA4 mode the non-applicable field is omitted. No extra per-event custom parameters.

| Parameter | Values |
| --- | --- |
| page_location | Canonical known HTTPS page with no query or fragment |
| page_referrer | Preceding known internal page or external origin only |
| page_title | Registry-backed public SEO page title |
| interaction_type | Controlled interaction verb or link type |
| interaction_target | Reviewed page/fragment, external public path, channel or controlled semantic target |
| interaction_context | Controlled placement: page, hero, header, desktop_nav, mobile_nav, footer, cta, breadcrumb, directory, content, command_search, newsletter or toc |
| scroll_depth | Numeric 25, 50, 75, 90, 100 milestones; null elsewhere in GTM |

| Event name in GTM and GA4 | interaction_type | interaction_target | Trigger |
| --- | --- | --- | --- |
| page_view | view | Public page path | Once per public pathname visit after consent |
| link_click | internal / section / external / file | Public path, known fragment, or allowlisted HTTPS origin/path | Actual link interaction |
| contact_click | contact | email, phone, whatsapp or public social channel name | Contact channel link |
| resume_download | download | /resume.pdf | Résumé PDF link |
| newsletter_signup | success | newsletter | Successful signup response |
| navigation_toggle | open / close | Known nav page or mobile_menu | Desktop menu or mobile drawer/group changes |
| search_open | open | site_search | Command search opened, never query contents |
| search_result_select | internal / section / external / file / contact / download | Sanitized public destination or contact channel | Select registry search result; also records conversion for contact/download |
| section_toggle | expand / collapse | Known page/section fragment | User-driven accordions / mobile article contents |
| anchor_copy | copy | Known page/section fragment | Clipboard copy succeeds |
| theme_change | select | light / dark / system | Appearance selection changes |
| scroll_depth | scroll | page | Each 25/50/75/90/100% threshold reached once per page visit |

For GTM, create a Custom Event trigger matching these exact names (no `portfolio_` prefix). Use Data Layer Variables named exactly like the seven columns above; map them to the GA4 Event tag using the Event variable for the event name, with analytics-storage consent. Suppress `scroll_depth` when null in the GA4 event tag if needed. Only one Google transport runs at a time: GTM takes precedence when configured. Keep enhanced measurement off to avoid duplicate/unsanitized automatic events.

### Local regression checks

```sh
pnpm exec tsx --test scripts/analytics-events.test.ts
```

The tests exercise exact route allowlisting, known section fragments, external path restrictions, contact redaction, query-free search, referrer scrubbing, fixed payload keys, resetting scroll_depth, and one-per-milestone scroll tracking. With optional local debug during development, allow analytics and inspect the data layer (do not send test hits to production).

## Search Console and go-live verification

The canonical domain already has a verified Search Console property. At audit it had no submitted sitemaps and 9 non-indexed pages due to other 4xx issues. Submit the new sitemap only after the approved production release is public and robots allows indexing. Confirm 200 responses for the canonical domain, review URL Inspection and validate the indexing issue after the fix.

Verify in Tag Assistant and GA4 DebugView/realtime after launch with consent: reject should load no tags; accept should load exactly the selected transport and report one view per pathname, with no query or unapproved fragment or personal form values. Test contact, résumé and successful newsletter conversions, navigational and section controls, query-free search selection, theme/copy and scroll milestones. Check delivery with a real production visit rather than manufacturing metrics from localhost.

Official references:
- https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic
- https://developers.google.com/analytics/devguides/collection/ga4/views
- https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications
- https://developers.google.com/tag-platform/tag-manager/datalayer
- https://nextjs.org/docs/app/guides/third-party-libraries
