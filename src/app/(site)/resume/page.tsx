import { Download } from "lucide-react";
import type { Metadata } from "next";
import { CareerSkills } from "@/components/site/career-sections";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { RelatedPages } from "@/components/site/related-pages";
import { Button } from "@/components/ui/button";
import { anchors } from "@/data/registry/anchors";
import { identityPageTitle } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";

const page = pageRegistry.resume;
export const metadata: Metadata = { title: identityPageTitle(page.nav.label) };

export default function ResumePage() {
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.nav.label}
      description={page.description}
      illustration={page.illustration}
    >
      <PageSection id={anchors.resumeDownload} title={page.download.label}>
        <Button
          size="lg"
          render={
            <LinkHoverCard
              href={page.download.href}
              previewTitle={page.download.label}
              download
            />
          }
        >
          <Download aria-hidden data-icon="inline-start" />
          {page.download.label}
        </Button>
      </PageSection>
      <CareerSkills />
      <RelatedPages items={page.related} />
    </PageFrame>
  );
}
