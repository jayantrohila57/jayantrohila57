import type { Metadata } from "next";
import { PageFrame } from "@/components/site/page-frame";
import { ProjectList } from "@/components/site/project-list";
import { RelatedPages } from "@/components/site/related-pages";
import {
  CollapsibleSection,
  SectionAccordion,
} from "@/components/site/section-accordion";
import { SectionHeading } from "@/components/site/section-heading";
import { identityPageTitle } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";
import { getAllWorkProjects } from "@/data/registry/work";

const page = pageRegistry.work;
export const metadata: Metadata = { title: identityPageTitle(page.nav.label) };

export default function WorkPage() {
  const projects = getAllWorkProjects();
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.nav.label}
      description={page.description}
      illustration={page.illustration}
    >
      <SectionAccordion sectionIds={[page.sectionId]}>
        <CollapsibleSection id={page.sectionId} title={page.sectionLabel}>
          <div className="space-y-7 pt-2">
            {page.groups.map((group) => {
              const grouped = projects.filter((project) =>
                group.category
                  ? project.categories.includes(group.category)
                  : !page.groups.some(
                      ({ category }) =>
                        category && project.categories.includes(category),
                    ),
              );
              return grouped.length ? (
                <section key={group.id} aria-labelledby={group.id}>
                  <SectionHeading
                    as="h3"
                    id={group.id}
                    className="mb-3 text-base font-semibold"
                  >
                    {group.title}
                  </SectionHeading>
                  <ProjectList label={group.title} projects={grouped} />
                </section>
              ) : null;
            })}
          </div>
        </CollapsibleSection>
      </SectionAccordion>
      <RelatedPages items={page.related} />
    </PageFrame>
  );
}
