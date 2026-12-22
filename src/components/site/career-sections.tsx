import { PageSection } from "@/components/site/page-section";
import {
  CollapsibleSection,
  SectionAccordion,
} from "@/components/site/section-accordion";
import { SectionHeading } from "@/components/site/section-heading";
import { anchors, experienceAnchor } from "@/data/registry/anchors";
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
        <ol className="divide-y divide-border border-y border-border">
          {experienceRecords.map((entry) => (
            <li key={entry.organization} className="py-4">
              <SectionHeading
                as="h3"
                id={experienceAnchor(entry.organization)}
                permalink={false}
                className="text-sm font-semibold"
              >
                {entry.title}
              </SectionHeading>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {entry.organization} · {entry.period}
              </p>
              <ul className="mt-2 list-disc space-y-1 ps-4 text-sm leading-relaxed text-muted-foreground">
                {entry.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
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
