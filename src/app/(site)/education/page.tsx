import { ArrowUpRight, Landmark } from "lucide-react";
import type { Metadata } from "next";
import { CredentialRow } from "@/components/site/credential-row";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFrame } from "@/components/site/page-frame";
import { RelatedPages } from "@/components/site/related-pages";
import {
  CollapsibleSection,
  SectionAccordion,
} from "@/components/site/section-accordion";
import { SectionHeading } from "@/components/site/section-heading";
import { anchors, institutionAnchor } from "@/data/registry/anchors";
import { educationRecords } from "@/data/registry/education-data";
import { identityPageTitle } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";

const page = pageRegistry.education;
const degrees = educationRecords.filter((item) => item.kind === "degree");
const certificates = educationRecords.filter(
  (item) => item.kind === "certification",
);

export const metadata: Metadata = { title: identityPageTitle(page.nav.label) };

export default function EducationPage() {
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.nav.label}
      description={page.description}
      illustration={page.illustration}
    >
      <SectionAccordion
        sectionIds={[anchors.educationDegrees, anchors.educationCredentials]}
      >
        <CollapsibleSection
          id={anchors.educationDegrees}
          title={page.degreesLabel}
          eyebrow={page.academicLabel}
        >
          <ol className="pb-1">
            {degrees.map(
              ({ credential, institution, period, institutionLink }, index) => (
                <li
                  key={institution}
                  className="group relative grid gap-x-8 gap-y-1.5 pb-7 ps-6 last:pb-0 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:ps-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute start-1.5 top-2 h-full border-s border-border group-last:hidden sm:start-30"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute start-1.5 top-2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/60 sm:start-30 ${index === 0 ? "bg-foreground" : "bg-background"}`}
                  />
                  <p className="font-mono text-xs leading-5 text-muted-foreground tabular-nums">
                    {period}
                  </p>
                  <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3">
                    <span className="col-start-1 row-start-1 grid size-9 place-items-center self-start rounded-md bg-muted/55 text-muted-foreground">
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
                </li>
              ),
            )}
          </ol>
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
