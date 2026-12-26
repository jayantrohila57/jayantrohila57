# Portfolio rebuild foundation

Local preview only. The former UI and shadcn setup were removed; restore or replace public routes before deploying. The old redirect map remains in Next config for migration, but most destination pages are not rendered yet. This scaffold is noindex. Legacy design documents are historical references.

## Preserved

- `content/`: all work case studies, articles, stack descriptions, content schemas and validation.
- `src/data/`, nonvisual source loaders, public metadata/career/resume data, and the résumé PDF generator.
- `public/`: existing images and résumé PDF. The PDF no longer regenerates implicitly during builds; run `pnpm generate:resume-pdf` when intentionally updating it.
- Existing content may reference shadcn as a technology or topic. Those references are content, not installed UI packages.

Use `pnpm dev --hostname 127.0.0.1 --port 3017` for local preview. No Notion or private vault integration.

## UI foundation

- shadcn is configured for Base UI (Mira), Tailwind CSS v4, Lucide and the official coss registry.
- Official coss theme and primitives are installed as scaffolding in `src/components/ui/`. The placeholder page does not import any of them.
- The repo-local project skills are `shadcn`, `coss`, and `coss-particles` under `.agents/skills/`.
- Add further coss registry items with `pnpm exec shadcn add @coss/<item>`. Do not switch this worktree to Radix.
