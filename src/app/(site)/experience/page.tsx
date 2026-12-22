import { BriefcaseBusiness, Building2, Code2 } from "lucide-react";
import type { Metadata } from "next";
import { ExperienceHistory } from "@/components/site/career-sections";
import { PageFacts } from "@/components/site/page-facts";
import { PageFrame } from "@/components/site/page-frame";
import { RelatedPages } from "@/components/site/related-pages";
import { generateStaticPageMetadata } from "@/config/metadata";
import { experienceRecords } from "@/data/registry/experience-data";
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
      <PageFacts
        items={[
          {
            label: "Professional roles",
            value: experienceRecords.length,
            icon: BriefcaseBusiness,
          },
          {
            label: "Organizations",
            value: new Set(experienceRecords.map((r) => r.organization)).size,
            icon: Building2,
          },
          {
            label: "Technologies used",
            value: new Set(experienceRecords.flatMap((r) => r.stack)).size,
            icon: Code2,
          },
        ]}
      />
      <ExperienceHistory />
      <RelatedPages items={page.related} />
    </PageFrame>
  );
}
