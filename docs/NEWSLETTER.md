# Newsletter signup

The shared footer includes the signup form. It is discoverable in site search
and reachable at `/#newsletter`. Its public text lives in the data registry.

The POST-only `/api/newsletter` endpoint checks email syntax, limits submitted
data, rejects cross-origin browser requests, and ignores a hidden bot trap.
It stores one private JSON file per normalized email address, deduplicated by a
SHA-256 filename. No subscriber addresses are exposed through a public endpoint
or included in the public content registry.

For local development the default destination is `.private-data/newsletter/`
(git ignored). On a self-hosted production server, explicitly set
`NEWSLETTER_STORAGE_DIR` to an absolute persistent **private** directory outside
the web root. Keep access restricted; never commit or publish these records.

Vercel deployments cannot persist local files. Before going live, replace the
file store with a destination providing durable storage, subscribe confirmation,
abuse protection and unsubscribe handling. Until then production submissions
without a configured persistent store fail visibly instead of pretending to save.
This feature only records signup requests; it does not send emails.

The signup endpoint issues an HTTP-only same-site management cookie to the
subscribing browser. Only the matching management credential can view or
opt out of the record at /subscriptions. Other browsers need to contact the
owner until email-based confirmation and management are connected. An opt-out
records the cancellation timestamp rather than erasing consent history.
Privacy and terms pages describe the current implementation; review them
against the production deployment before making the website public.
