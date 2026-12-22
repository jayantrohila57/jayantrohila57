import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BrandMark } from "@/components/site/brand-mark";
import { IndexLinks } from "@/components/site/index-links";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { anchors, technologyAnchor } from "@/data/registry/anchors";
import { brandForTechnology } from "@/data/registry/brands";
import { identityPageTitle } from "@/data/registry/identity";
import { publicDirectory } from "@/data/registry/navigation-registry";
import { pageRegistry } from "@/data/registry/pages";
import {
  getProjectScreenshotPath,
  projectHasScreenshot,
  projectScreenshotSize,
} from "@/data/registry/project-media";
import { getPublicProjectSections } from "@/data/registry/project-sections";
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
  const sections = getPublicProjectSections(project);
  const packageLink = publicDirectory.find(
    (item) =>
      item.subcategory === "packages" &&
      item.label === `${project.title} · npm`,
  );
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
    ...(packageLink
      ? [{ title: packageLink.label, href: packageLink.href, external: true }]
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
      <PageSection
        id={anchors.projectFacts}
        title={pageRegistry.project.factsLabel}
      >
        <dl className="grid max-w-3xl gap-x-6 gap-y-3 border-y border-border py-3 min-[380px]:grid-cols-2">
          {[
            ["Status", project.status],
            ["Timeframe", project.caseStudy?.atGlance.duration ?? project.year],
            ["Role", project.caseStudy?.atGlance.role ?? project.role],
            ["Team", project.caseStudy?.atGlance.team],
          ]
            .filter(([, value]) => Boolean(value))
            .map(([key, value]) => (
              <div key={key}>
                <dt className="text-xs text-muted-foreground">{key}</dt>
                <dd className="mt-0.5 text-sm font-medium">{value}</dd>
              </div>
            ))}
        </dl>
      </PageSection>
      {projectHasScreenshot(project.slug) && (
        <div className="overflow-hidden rounded-xl border border-border bg-muted/30">
          <Image
            alt={`${project.title} interface`}
            src={getProjectScreenshotPath(project.slug)}
            {...projectScreenshotSize}
            className="h-auto w-full"
            sizes="(min-width: 1152px) 1088px, 100vw"
          />
        </div>
      )}
      <PageSection
        id={anchors.projectLinks}
        title={pageRegistry.project.linksLabel}
      >
        <IndexLinks items={items} label={pageRegistry.project.linksLabel} />
      </PageSection>
      {sections.map((section) => (
        <PageSection key={section.id} id={section.id} title={section.title}>
          {section.list ? (
            <ul className="max-w-3xl list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-muted-foreground">
              {section.body.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <div className="max-w-3xl space-y-2 text-sm leading-relaxed text-muted-foreground">
              {section.body.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          )}
        </PageSection>
      ))}
      {project.stack.length > 0 && (
        <PageSection
          id={anchors.projectStack}
          title={pageRegistry.project.stackLabel}
        >
          <ul className="flex flex-wrap gap-1.5">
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
        </PageSection>
      )}
    </PageFrame>
  );
}
