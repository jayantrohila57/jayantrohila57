import { Download } from "lucide-react";
import type { Metadata } from "next";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFrame } from "@/components/site/page-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { anchors, experienceAnchor } from "@/data/registry/anchors";
import { identityPageTitle } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";
import { resumeData } from "@/data/registry/resume-data";

const page = pageRegistry.resume;
export const metadata: Metadata = { title: identityPageTitle(page.nav.label) };

export default function ResumePage() {
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.nav.label}
      description={page.description}
    >
      <SectionHeading
        id={anchors.resumeDownload}
        className="mb-2 text-lg font-semibold"
      >
        {page.download.label}
      </SectionHeading>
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
      <section className="mt-8 max-w-2xl" aria-label={page.experienceLabel}>
        <SectionHeading
          id={anchors.resumeExperience}
          className="mb-3 text-lg font-semibold"
        >
          {page.experienceLabel}
        </SectionHeading>
        <ul className="divide-y divide-border">
          {resumeData.experience.map((entry) => (
            <li key={entry.organization} className="py-3">
              <SectionHeading
                as="h3"
                permalink={false}
                id={experienceAnchor(entry.organization)}
                label={entry.organization}
                className="text-sm font-semibold"
              >
                {entry.title}
              </SectionHeading>
              <p className="text-sm text-muted-foreground">
                {entry.organization} · {entry.period}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </PageFrame>
  );
}
