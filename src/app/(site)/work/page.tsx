import { FolderCode, GitFork, Globe, Layers3 } from "lucide-react";
import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/site/collection-browser";
import { PageFacts } from "@/components/site/page-facts";
import { PageFrame } from "@/components/site/page-frame";
import { ProjectListItem } from "@/components/site/project-list";
import { RelatedPages } from "@/components/site/related-pages";
import {
  CollapsibleSection,
  SectionAccordion,
} from "@/components/site/section-accordion";
import { generateStaticPageMetadata } from "@/config/metadata";
import { pageRegistry } from "@/data/registry/pages";
import { getAllWorkProjects } from "@/data/registry/work";

const page = pageRegistry.work;
export const metadata: Metadata = generateStaticPageMetadata("/work");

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
      <PageFacts
        items={[
          {
            label: "Public projects",
            value: projects.length,
            icon: FolderCode,
          },
          {
            label: "Live websites",
            value: projects.filter((p) => !!p.links.live).length,
            icon: Globe,
          },
          {
            label: "Source repositories",
            value: projects.filter((p) => !!p.links.github).length,
            icon: GitFork,
          },
          {
            label: "Project categories",
            value: page.groups.length,
            icon: Layers3,
          },
        ]}
      />
      <SectionAccordion sectionIds={[page.sectionId]}>
        <CollapsibleSection id={page.sectionId} title={page.sectionLabel}>
          <CollectionBrowser
            label="Search projects"
            noun="projects"
            placeholder="Search by project, technology, or status…"
            densityControl
            groups={page.groups.map((group) => ({
              id: group.id,
              title: group.title,
              items: projects
                .filter((project) =>
                  group.category
                    ? project.categories.includes(group.category)
                    : !page.groups.some(
                        ({ category }) =>
                          category && project.categories.includes(category),
                      ),
                )
                .map((project) => ({
                  id: project.slug,
                  search: [
                    project.title,
                    project.summary,
                    project.status,
                    project.year,
                    ...project.stack,
                    ...project.categories,
                  ].join(" "),
                  content: <ProjectListItem project={project} />,
                })),
            }))}
          />
        </CollapsibleSection>
      </SectionAccordion>
      <RelatedPages items={page.related} />
    </PageFrame>
  );
}
