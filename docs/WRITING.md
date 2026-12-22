# Writing module

Articles live in `src/data/registry/content/writing` as MDX. Frontmatter supplies title, summary, publication date, category, tags, and optional HTTPS references. This metadata drives the article index, related articles, command search, and article sidebar.

The article route renders the existing PageFrame reading variant with a readable content column and a sticky, active table of contents plus related writing on desktop. Mobile has an expandable table of contents above the article.

## Content authoring

- Use real Markdown headings (`##`, `###`, `####`) for automatic anchors and the table of contents.
- Specify a language and optionally a filename on fenced code, for example `tsx title="example.tsx"`. Shiki renders light and dark palettes. The shared code viewer adds line numbers, copying and optional wrapping without trapping vertical page scroll.
- Use `<ArticleCallout type="note" title="Context">…</ArticleCallout>` for notes. `tip` and `warning` are also supported.
- Standard MDX paragraphs, emphasis, lists, blockquotes, links and tables use the shared reading styles.
- Put factual source links into the `references` frontmatter list as `{ label, href, description? }`. The references section and its table-of-contents link are generated automatically. Do not add private work materials or client data.
- Related writing is selected by shared tags and category, with date as a tie breaker.
