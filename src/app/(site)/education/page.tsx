import {
  ArrowUpRight,
  BadgeCheck,
  GraduationCap,
  Landmark,
} from "lucide-react";
import type { Metadata } from "next";
import { CredentialRow } from "@/components/site/credential-row";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFacts } from "@/components/site/page-facts";
import { PageFrame } from "@/components/site/page-frame";
import { RelatedPages } from "@/components/site/related-pages";
import {
  CollapsibleSection,
  SectionAccordion,
} from "@/components/site/section-accordion";
import { SectionHeading } from "@/components/site/section-heading";
import { Timeline, TimelineItem } from "@/components/site/timeline";
import { generateStaticPageMetadata } from "@/config/metadata";
import { anchors, institutionAnchor } from "@/data/registry/anchors";
import { educationRecords } from "@/data/registry/education-data";
import { pageRegistry } from "@/data/registry/pages";

const page = pageRegistry.education;
const degrees = educationRecords.filter((item) => item.kind === "degree");
const certificates = educationRecords.filter(
  (item) => item.kind === "certification",
);

export const metadata: Metadata = generateStaticPageMetadata("/education");

export default function EducationPage() {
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
            label: "Degrees & diploma",
            value: degrees.length,
            icon: GraduationCap,
          },
          {
            label: "Courses & skill badges",
            value: certificates.length,
            icon: BadgeCheck,
          },
        ]}
      />
      <SectionAccordion
        sectionIds={[anchors.educationDegrees, anchors.educationCredentials]}
      >
        <CollapsibleSection
          id={anchors.educationDegrees}
          title={page.degreesLabel}
          eyebrow={page.academicLabel}
        >
          <Timeline>
            {degrees.map(
              ({ credential, institution, period, institutionLink }, index) => (
                <TimelineItem
                  key={institution}
                  active={index === 0}
                  period={<p className="font-mono">{period}</p>}
                >
                  <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3">
                    <span className="col-start-1 row-start-1 site-tile-icon self-start">
                      <Landmark
                        aria-hidden="true"
                        className="size-4.5"
                        strokeWidth={1.45}
                      />
                    </span>
                    <div className="col-start-2 row-start-1 min-w-0">
                      <SectionHeading
                        as="h3"
                        id={institutionAnchor(institution)}
                        className="text-sm leading-relaxed font-semibold sm:text-base"
                        permalink={false}
                      >
                        {institution}
                      </SectionHeading>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                        {credential}
                      </p>
                      <LinkHoverCard
                        href={institutionLink.href}
                        previewTitle={institution}
                        description={
                          page.institutionLinkLabels[institutionLink.kind]
                        }
                        aria-label={`${page.institutionLinkLabels[institutionLink.kind]}: ${institution}`}
                        className="mt-0.5 inline-flex min-h-9 items-center gap-1.5 rounded-sm text-xs font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {page.institutionLinkLabels[institutionLink.kind]}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 text-muted-foreground"
                        />
                      </LinkHoverCard>
                    </div>
                  </div>
                </TimelineItem>
              ),
            )}
          </Timeline>
        </CollapsibleSection>
        <CollapsibleSection
          id={anchors.educationCredentials}
          title={page.credentialsLabel}
          eyebrow={page.independentLabel}
        >
          <p className="text-sm text-muted-foreground">
            {page.credentialPreviewNote}
          </p>
          <ul className="mt-1 divide-y divide-border">
            {certificates.map((record) => (
              <CredentialRow key={record.credential} record={record} />
            ))}
          </ul>
        </CollapsibleSection>
      </SectionAccordion>
      <RelatedPages items={page.related} />
    </PageFrame>
  );
}
