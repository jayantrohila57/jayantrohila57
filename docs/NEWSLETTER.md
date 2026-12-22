# Newsletter signup

The shared footer includes the signup form, discoverable in site search and at
/#newsletter. Public copy lives in the data registry.

The POST-only /api/newsletter endpoint validates email syntax, limits the actual
request body, rejects cross-origin browser requests, and ignores a hidden bot trap.
The HTTP-only management cookie lets the subscribing browser view and opt out of
its own record. Duplicate requests do not reveal membership or receive access to
an existing subscriber's record. Unsubscribe and authenticated resubscribe retain
consent history. The feature records signup requests only, not email delivery.
Email-based confirmation and cross-device management are separate future work.

## Production: private Google Sheets

The server uses Google Sheets API with a dedicated service account that has **no
Cloud project roles** and writer access only to the private subscriber workbook.
Never share this workbook publicly or with unrelated accounts. Add these three
server-only Vercel production variables:

- NEWSLETTER_GOOGLE_SHEET_ID: private spreadsheet ID.
- NEWSLETTER_GOOGLE_SHEET_GRID_ID: numeric Subscribers tab ID.
- NEWSLETTER_GOOGLE_SERVICE_ACCOUNT_JSON: service-account JSON, Vercel Secret.

Never put credentials in NEXT_PUBLIC_* variables, source control, analytics or a
public registry. Access tokens are short-lived and cached only in server memory.
The sheet contains subscriber key (SHA-256 normalized email), email, consent,
requested timestamp, management-token SHA-256 hash (never the raw token), status
and unsubscribe timestamp. The API stores text values, not formulas. A unique
named-range marker plus row append in a single Sheets batch prevents concurrent
duplicate records. Do not rename headers, delete internal named ranges, or move
and physically sort records while the site is active; use Google Sheets filter
views for viewing and sorting. Email addresses and management hashes are private.

The footer offers RSS and contact instead of a broken form when persistent
storage isn't configured. Backend errors fail closed; the API never claims a
failed write succeeded.

## Local and self-hosted

For local development, .private-data/newsletter/ is git ignored. For self-hosted
production use NEWSLETTER_STORAGE_DIR as an absolute persistent private
directory outside the web root. Vercel cannot persist local files and requires the
Sheets backend. Prefer a scratch store or dedicated test sheet for automated
browser tests; don't populate the production list with test signups.

## Verified 2026-12-22

The dedicated service account and private Sheet were provisioned. A live synthetic
concurrent signup verified one row and one valid management credential, rejection
of the other credential, unsubscribe and authenticated resubscribe. The test row
and marker were removed after verification. The Vercel production environment
contains the scoped JSON Secret and sheet configuration. Deploy this branch to
activate the production form. No private credentials are included in this repo.
