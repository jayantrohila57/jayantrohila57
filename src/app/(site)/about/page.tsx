import type { Metadata } from "next";
import { IndexLinks } from "@/components/site/index-links";
import { JsonLd } from "@/components/site/json-ld";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { generateStaticPageMetadata } from "@/config/metadata";
import { anchors } from "@/data/registry/anchors";
import { pageRegistry } from "@/data/registry/pages";
import { profilePageStructuredData } from "@/lib/structured-data";

const page = pageRegistry.about;
export const metadata: Metadata = generateStaticPageMetadata("/about");

export default function AboutPage() {
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.nav.label}
      description={page.description}
      illustration={page.illustration}
    >
      <JsonLd data={profilePageStructuredData()} />
      <PageSection id={anchors.aboutStrengths} title={page.strengthsLabel}>
        <ul className="max-w-3xl list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted-foreground">
          {page.strengths.map((strength) => (
            <li key={strength}>{strength}</li>
          ))}
        </ul>
      </PageSection>
      <PageSection id={anchors.aboutLinks} title={page.listLabel}>
        <IndexLinks
          label={page.listLabel}
          items={page.links.map((item) => ({
            title: item.label,
            href: item.href,
            description: item.description,
          }))}
        />
      </PageSection>
    </PageFrame>
  );
}
