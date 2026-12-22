# Public navigation and link registry

`src/data/registry/navigation-registry.ts` composes the public, navigable inventory. Header menus, the mobile drawer, footer, breadcrumb parent chains, command search and directory previews use these same records.

- Define static route labels, descriptions, and structure in `src/data/registry/navigation.ts`.
- Edit a project or article's MDX metadata to update its route, menu label, breadcrumb, and command result together. Do not hand-copy an MDX entry into navigation.
- Define directory categories in `src/data/registry/link-categories.ts`. Use stable category keys; they are public URL fragments. Subcategory keys define the footer hierarchy. The footer automatically groups entries and lets visitors expand longer lists.
- Add outbound links in `src/data/registry/public-links.ts`. Use the canonical public URL, accurate title and short description. Leave out sign-in and recovery URLs, account connection details, private inventory, unconfirmed lookalikes, and broker listings. Baseline: 85 unique public URLs in six categories, including 26 release and pull-request URLs. GitHub issue URLs are excluded. Profile redirects or platform login gates may affect what visitors can see.
- Use the existing COSS theme tokens for new navigation surfaces. The local GitHub photo is served without a third-party browser request.

## Reusable link previews

Use `<LinkHoverCard href={item.href} previewTitle={item.label} description={item.description}>…</LinkHoverCard>` for a normal link. It renders the actual anchor (no nested links), and accepts a Base UI `render` element when composing it with another primitive. Use plain anchors for controls such as skip-to-content, back-to-top, and mailto.

Preview data loads only after hover or keyboard focus. Internal pages use registry metadata and local project images. External previews read public Open Graph, Twitter Card, and standard metadata from exact registered URLs. The card displays local branding first, then an available raster favicon or globe. If a site rejects preview requests or omits metadata, the link remains usable with its original title and description.

The endpoint is Node-only and is not a generic URL proxy. Pages, redirects, and metadata-linked images must pass HTTPS and public DNS checks before connecting to the validated IP. It does not forward browser credentials, run page scripts, or serve remote HTML or SVG. Requests and payload sizes are bounded.

## Creator support

The support category lists ways to fund Jayant’s work, not companies or people claimed as sponsors. [GitHub Sponsors](https://github.com/sponsors/jayantrohila57) is linked from the repository README and verified as a public sponsorship page. [Buy Me a Coffee](https://buymeacoffee.com/jayantrohila) is Jayant’s public creator-support page. Add another funding destination only after confirming it belongs to Jayant and accepts support.
