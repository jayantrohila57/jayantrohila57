import type { Metadata } from "next";
import { DirectoryLinks } from "@/components/site/directory-links";
import { PageFrame } from "@/components/site/page-frame";
import { identityPageTitle } from "@/data/registry/identity";
import { directoryLinkCategories } from "@/data/registry/link-categories";
import { publicDirectory } from "@/data/registry/navigation-registry";
import { pageRegistry } from "@/data/registry/pages";

const page = pageRegistry.elsewhere;
export const metadata: Metadata = { title: identityPageTitle(page.nav.label) };

export default function ElsewherePage() {
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.title}
      description={page.description}
      aside={
        <dl className="flex flex-wrap gap-x-8 gap-y-4 sm:gap-x-10">
          <div>
            <dt className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              {page.linkCountLabel}
            </dt>
            <dd className="mt-0.5 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
              {publicDirectory.length}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              {page.categoryCountLabel}
            </dt>
            <dd className="mt-0.5 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
              {directoryLinkCategories.length}
            </dd>
          </div>
        </dl>
      }
    >
      <DirectoryLinks links={publicDirectory} />
    </PageFrame>
  );
}
