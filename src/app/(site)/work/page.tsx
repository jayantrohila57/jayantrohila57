import type { Metadata } from "next";
import { IndexLinks } from "@/components/site/index-links";
import { PageFrame } from "@/components/site/page-frame";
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
    >
      <section aria-labelledby={page.sectionId} className="scroll-mt-24">
        <SectionHeading
          id={page.sectionId}
          className="mb-2 text-lg font-semibold"
        >
          {page.sectionLabel}
        </SectionHeading>
        <IndexLinks
          label={page.listLabel}
          items={projects.map((project) => ({
            title: project.title,
            href: `/work/${project.slug}`,
            description: project.summary,
            meta: project.year,
          }))}
        />
      </section>
    </PageFrame>
  );
}
