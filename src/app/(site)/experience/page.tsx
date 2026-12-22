import type { Metadata } from "next";
import { ExperienceHistory } from "@/components/site/career-sections";
import { PageFrame } from "@/components/site/page-frame";
import { RelatedPages } from "@/components/site/related-pages";
import { generateStaticPageMetadata } from "@/config/metadata";
import { pageRegistry } from "@/data/registry/pages";

const page = pageRegistry.experience;
export const metadata: Metadata = generateStaticPageMetadata("/experience");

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
