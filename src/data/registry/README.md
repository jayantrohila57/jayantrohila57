# Public portfolio data registry

This folder is the publishing source for jayantrohila.com. Keep public content here and use UI components to display it rather than copying facts or destinations into components.

| Edit | Source |
| --- | --- |
| Name, role, contact details, canonical site and primary profiles | `identity.ts` |
| Bio, home and section copy, SEO text | `site.ts`, `pages.ts`, `page-seo.ts` |
| Social profiles, external links and creator support | `public-links.ts`, `link-categories.ts` |
| Internal pages, header, footer, breadcrumbs and command search | `navigation.ts` for static routes; `navigation-registry.ts` assembles the shared index |
| Projects, posts, stack, updates | `content/work/`, `content/writing/`, `content/stack/`, `content/updates/` |
| Résumé experience, education and skills | `resume-data.ts`; optional PDF generator reads from the same record |
| Brand assets, name mapping and media references | `svgl-assets.ts`, `brands.ts`, `project-media.ts`; binary assets remain under `public/` |

The TypeScript loaders (`source.ts`, `work.ts`, `writing.ts`) read the MDX collections. Edit the MDX rather than duplicating project or article metadata across views. Link previews use the registry for internal pages and fallback labels, and fetch external previews only for registered public destinations. Data returned by another site is presentation-only and does not overwrite this registry.

Run `pnpm run validate:content` to check links, taxonomy, assets, and MDX frontmatter. `pnpm build` also runs these checks. Keep the private Obsidian vault, account and recovery records, and private source evidence outside this repo. UI mechanics and framework configuration live outside the registry.

## Site search and section links

`search-index.ts` builds the command-search index from the rendered public registry: page content, article headings and text, projects and their technology stacks, résumé experience, footer groups, and every public outbound link. New or revised MDX text is indexed on build. The index intentionally excludes drafts, private records, and the bodies of PDFs or of third-party sites.

Use constants or fragment helpers from `anchors.ts` for new public sections. Keep existing fragment IDs when changing heading text. Use `SectionHeading` to provide the hover-to-copy control on actual page sections. For bookkeeping labels such as footer subgroups, keep their stable target IDs and set `permalink={false}`.
