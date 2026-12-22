import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandMark } from "@/components/site/brand-mark";
import { IndexLinks } from "@/components/site/index-links";
import { PageFrame } from "@/components/site/page-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { anchors, technologyAnchor } from "@/data/registry/anchors";
import { brandForTechnology } from "@/data/registry/brands";
import { identityPageTitle } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";
import { getAllWorkProjects, getWorkProject } from "@/data/registry/work";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllWorkProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getWorkProject((await params).slug);
  return project ? { title: identityPageTitle(project.title) } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getWorkProject((await params).slug);
  if (!project) notFound();
  const items = [
    ...(project.links.github
      ? [
          {
            title: pageRegistry.project.repositoryLabel,
            href: project.links.github,
            external: true,
          },
        ]
      : []),
    ...(project.links.live
      ? [
          {
            title: pageRegistry.project.demoLabel,
            href: project.links.live,
            external: true,
          },
        ]
      : []),
    pageRegistry.project.back,
  ];
  return (
    <PageFrame
      path={`/work/${project.slug}`}
      eyebrow={pageRegistry.project.eyebrow}
      title={project.title}
      description={project.summary}
    >
      <SectionHeading
        id={anchors.projectLinks}
        className="mb-2 text-lg font-semibold"
      >
        {pageRegistry.project.linksLabel}
      </SectionHeading>
      <IndexLinks items={items} label={pageRegistry.project.linksLabel} />
      {project.stack.length > 0 && (
        <section
          className="mt-8 max-w-3xl border-t border-border pt-5"
          aria-labelledby="project-stack"
        >
          <SectionHeading
            id={anchors.projectStack}
            className="text-sm font-semibold"
          >
            {pageRegistry.project.stackLabel}
          </SectionHeading>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {project.stack.map((name) => {
              const brand = brandForTechnology(name);
              return (
                <li
                  key={name}
                  id={technologyAnchor(name)}
                  data-section-anchor=""
                  className="inline-flex min-h-7 scroll-mt-24 items-center gap-1.5 rounded-md border border-border bg-muted/30 px-2 py-1 text-xs font-medium"
                >
                  {brand && <BrandMark brand={brand} className="size-3.5" />}
                  {name}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </PageFrame>
  );
}
