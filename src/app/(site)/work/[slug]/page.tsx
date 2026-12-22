import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandMark } from "@/components/site/brand-mark";
import { IndexLinks } from "@/components/site/index-links";
import { JsonLd } from "@/components/site/json-ld";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { ProjectArchitecture } from "@/components/site/project-architecture";
import {
  ProjectPreview,
  RepositoryActions,
} from "@/components/site/project-list";
import { generateProjectPageMetadata } from "@/config/metadata";
import { anchors, technologyAnchor } from "@/data/registry/anchors";
import { brandForTechnology } from "@/data/registry/brands";
import { getProjectContributions } from "@/data/registry/contribution-data";
import { publicDirectory } from "@/data/registry/navigation-registry";
import { pageRegistry } from "@/data/registry/pages";
import { getProjectPreview } from "@/data/registry/project-media";
import { getPublicProjectSections } from "@/data/registry/project-sections";
import {
  getRepositoryRecord,
  repositorySnapshotDate,
} from "@/data/registry/repository-data";
import { getAllWorkProjects, getWorkProject } from "@/data/registry/work";
import { projectWebPageStructuredData } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllWorkProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getWorkProject((await params).slug);
  if (!project) notFound();
  return generateProjectPageMetadata(project);
}

export default async function ProjectPage({ params }: Props) {
  const project = getWorkProject((await params).slug);
  if (!project) notFound();
  const sections = getPublicProjectSections(project);
  const repository = getRepositoryRecord(project.slug);
  const contributions = getProjectContributions(project.slug);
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
      outline={[
        { id: anchors.projectFacts, title: pageRegistry.project.factsLabel },
        { id: anchors.projectLinks, title: pageRegistry.project.linksLabel },
        ...sections.map(({ id, title }) => ({ id, title })),
        ...(project.references?.length
          ? [
              {
                id: anchors.projectReferences,
                title: pageRegistry.project.referencesLabel,
              },
            ]
          : []),
        ...(contributions.length
          ? [
              {
                id: "development-activity",
                title: pageRegistry.project.contributionsLabel,
              },
            ]
          : []),
        ...(project.stack.length
          ? [
              {
                id: anchors.projectStack,
                title: pageRegistry.project.stackLabel,
              },
            ]
          : []),
      ]}
      path={`/work/${project.slug}`}
      eyebrow={pageRegistry.project.eyebrow}
      title={project.title}
      description={project.summary}
    >
      <JsonLd data={projectWebPageStructuredData(project)} />
      <div className="space-y-2">
        <ProjectPreview project={project} />
        <p className="text-xs text-muted-foreground">
          {getProjectPreview(project.slug)?.kind === "repository"
            ? "Repository illustration"
            : (getProjectPreview(project.slug)?.label ?? "Project preview")}
        </p>
      </div>
      <PageSection
        id={anchors.projectFacts}
        title={pageRegistry.project.factsLabel}
      >
        <dl className="grid gap-px overflow-hidden rounded-lg border border-border bg-border min-[380px]:grid-cols-2 lg:grid-cols-3">
          {[
            ["Status", project.status],
            ["Timeframe", project.caseStudy?.atGlance.duration ?? project.year],
            ["Role", project.caseStudy?.atGlance.role ?? project.role],
            ["Team", project.caseStudy?.atGlance.team],
            ["Repository language", repository?.language],
            ["Repository created", repository?.createdOn],
            ["Last public code push", repository?.lastPushOn],
            [
              "Repository license",
              repository ? (repository.license ?? "Not identified") : undefined,
            ],
            [
              "Repository snapshot",
              repository ? repositorySnapshotDate : undefined,
            ],
          ]
            .filter(([, value]) => Boolean(value))
            .map(([key, value]) => (
              <div key={key} className="min-w-0 bg-background p-4 sm:p-5">
                <dt className="text-xs text-muted-foreground">{key}</dt>
                <dd className="mt-0.5 break-words text-sm font-medium">
                  {value}
                </dd>
              </div>
            ))}
        </dl>
      </PageSection>
      <PageSection
        id={anchors.projectLinks}
        title={pageRegistry.project.linksLabel}
      >
        <div className="mb-4">
          <RepositoryActions project={project} />
        </div>
        <IndexLinks items={items} label={pageRegistry.project.linksLabel} />
      </PageSection>
      {sections.map((section) => (
        <PageSection
          key={section.id}
          id={section.id}
          title={section.title}
          aliases={section.aliases}
        >
          {section.flow ? (
            <ProjectArchitecture steps={section.flow} />
          ) : section.list ? (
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
      {Boolean(project.references?.length) && (
        <PageSection
          id={anchors.projectReferences}
          title={pageRegistry.project.referencesLabel}
        >
          <IndexLinks
            label={pageRegistry.project.referencesLabel}
            items={(project.references ?? []).map((ref) => ({
              title: ref.label,
              href: ref.href,
              description: ref.description,
            }))}
          />
        </PageSection>
      )}
      {contributions.length > 0 && (
        <PageSection
          id="development-activity"
          title={pageRegistry.project.contributionsLabel}
        >
          <IndexLinks
            label={pageRegistry.project.contributionsLabel}
            items={contributions.slice(0, 5).map((item) => ({
              title: item.title,
              href: item.href,
              meta: `Merged ${item.mergedOn}`,
            }))}
          />
        </PageSection>
      )}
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
