import { ArrowUpRight, Building2, Globe, MapPin } from "lucide-react";
import { BrandMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageSection } from "@/components/site/page-section";
import {
  CollapsibleSection,
  SectionAccordion,
} from "@/components/site/section-accordion";
import { SectionHeading } from "@/components/site/section-heading";
import { Timeline, TimelineItem } from "@/components/site/timeline";
import { anchors, experienceAnchor } from "@/data/registry/anchors";
import { brandForTechnology } from "@/data/registry/brands";
import { experienceRecords } from "@/data/registry/experience-data";
import { pageRegistry } from "@/data/registry/pages";
import { resumeData } from "@/data/registry/resume-data";

export function ExperienceHistory() {
  return (
    <SectionAccordion sectionIds={[anchors.experienceHistory]}>
      <CollapsibleSection
        id={anchors.experienceHistory}
        title={pageRegistry.experience.sectionLabel}
      >
        <Timeline dates="wide">
          {experienceRecords.map((entry) => (
            <TimelineItem
              key={entry.organization}
              active={entry.current}
              period={
                <>
                  <p className="font-mono">{entry.period}</p>
                  {entry.current && (
                    <p className="mt-0.5 font-medium text-foreground">
                      {pageRegistry.experience.currentLabel}
                    </p>
                  )}
                </>
              }
            >
              <div className="grid max-w-3xl grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-md bg-muted/55 text-muted-foreground">
                  <Building2
                    aria-hidden="true"
                    className="size-4.5"
                    strokeWidth={1.45}
                  />
                </span>
                <div className="min-w-0">
                  <SectionHeading
                    as="h3"
                    id={experienceAnchor(entry.organization)}
                    permalink={false}
                    className="text-base leading-snug font-semibold"
                  >
                    {entry.title}
                  </SectionHeading>
                  <p className="mt-1 text-sm font-medium">
                    {entry.organization}
                    <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                      · {entry.employmentType}
                    </span>
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin aria-hidden="true" className="size-3.5" />
                      {entry.location}
                    </span>
                    <LinkHoverCard
                      href={entry.website}
                      previewTitle={entry.organization}
                      aria-label={`${pageRegistry.experience.websiteLabel}: ${entry.organization}`}
                      className="inline-flex min-h-9 items-center gap-1 rounded-sm font-medium underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11"
                    >
                      <Globe aria-hidden="true" className="size-3.5" />
                      {new URL(entry.website).hostname}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </LinkHoverCard>
                  </div>
                  <ul className="mt-2 max-w-2xl list-disc space-y-1.5 ps-4 text-sm leading-relaxed text-muted-foreground">
                    {entry.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="mt-3">
                    <p className="mb-1.5 text-xs font-medium text-muted-foreground">
                      {pageRegistry.experience.stackLabel}
                    </p>
                    <ul
                      aria-label={pageRegistry.experience.stackLabel}
                      className="flex flex-wrap gap-1.5"
                    >
                      {entry.stack.map((technology) => {
                        const brand = brandForTechnology(technology);
                        return (
                          <li
                            key={technology}
                            className="inline-flex min-h-7 items-center gap-1.5 rounded-md border border-border bg-muted/30 px-2 py-1 text-xs font-medium"
                          >
                            {brand && (
                              <BrandMark brand={brand} className="size-3.5" />
                            )}
                            {technology}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </CollapsibleSection>
    </SectionAccordion>
  );
}

export function CareerSkills() {
  return (
    <PageSection
      id={anchors.resumeSkills}
      title={pageRegistry.resume.skillsLabel}
    >
      <ul className="list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted-foreground">
        {resumeData.skills.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </PageSection>
  );
}
