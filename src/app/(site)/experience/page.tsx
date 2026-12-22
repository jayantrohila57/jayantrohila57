import type { Metadata } from "next";
import { ExperienceHistory } from "@/components/site/career-sections";
import { PageFrame } from "@/components/site/page-frame";
import { RelatedPages } from "@/components/site/related-pages";
import { identityPageTitle } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";

const page = pageRegistry.experience;
export const metadata: Metadata = { title: identityPageTitle(page.nav.label) };

export default function ExperiencePage() {
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.nav.label}
      description={page.description}
      illustration={page.illustration}
    >
      <ExperienceHistory />
      <RelatedPages items={page.related} />
    </PageFrame>
  );
}
