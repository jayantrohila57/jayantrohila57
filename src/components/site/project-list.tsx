import {
  ArrowRight,
  ArrowUpRight,
  CircleDot,
  Download,
  FolderCode,
  GitFork,
  GitPullRequest,
  Globe,
  Star,
  Tag,
} from "lucide-react";
import Image from "next/image";
import { BrandMark, TechnologyMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { RepositoryArtwork } from "@/components/site/project-artwork";
import { getDistributionRecord } from "@/data/registry/distribution-data";
import type { PortfolioProject } from "@/data/registry/portfolio-types";
import { getProjectPreview } from "@/data/registry/project-media";
import {
  getRepositoryActions,
  getRepositoryRecord,
  repositorySnapshotDate,
} from "@/data/registry/repository-data";

const icons = {
  issues: CircleDot,
  pulls: GitPullRequest,
  releases: Tag,
  stars: Star,
  forks: GitFork,
};

export function RepositoryActions({
  project,
  compact = false,
}: {
  project: PortfolioProject;
  compact?: boolean;
}) {
  const repo = getRepositoryRecord(project.slug);
  if (!repo) return null;
  const actions = getRepositoryActions(project.slug);
  const distribution = getDistributionRecord(project.slug);
  return (
    <div
      className={
        compact ? "flex flex-wrap items-center gap-x-5 gap-y-1" : "space-y-2"
      }
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        {actions
          .filter((item) => item.kind === "stars" || item.kind === "forks")
          .map((action) => {
            const Icon = action.kind === "stars" ? Star : GitFork;
            return (
              <LinkHoverCard
                key={action.href}
                href={action.href}
                previewTitle={action.description}
                aria-label={action.description}
                className="inline-flex min-h-6 items-center gap-1 rounded-sm hover:text-foreground pointer-coarse:min-h-11"
              >
                <Icon aria-hidden className="size-3.5" />
                <span className="tabular-nums">{action.label}</span>
                <span className="sr-only">{action.kind}</span>
              </LinkHoverCard>
            );
          })}
        <span
          title={`Open issues and pull requests combined · ${repositorySnapshotDate}`}
          className="inline-flex items-center gap-1"
        >
          <CircleDot aria-hidden className="size-3.5" />
          <span className="tabular-nums">{repo.openIssuesAndPullRequests}</span>{" "}
          open items
        </span>
        {repo.license && <span>{repo.license}</span>}
        {distribution && (
          <LinkHoverCard
            href={distribution.href}
            previewTitle={distribution.title}
            description={`${distribution.platform} · v${distribution.version} · ${distribution.metric.period}`}
            className="inline-flex items-center gap-1 hover:underline hover:underline-offset-4"
          >
            <Download aria-hidden className="size-3.5" />
            {distribution.metric.value.toLocaleString("en-US")}{" "}
            {distribution.metric.label}
          </LinkHoverCard>
        )}
        {!compact && <span>Snapshot · {repositorySnapshotDate}</span>}
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium">
        {actions
          .filter((item) => item.kind !== "stars" && item.kind !== "forks")
          .map((action) => {
            const Icon = action.kind === "source" ? null : icons[action.kind];
            return (
              <LinkHoverCard
                key={action.href}
                href={action.href}
                previewTitle={action.label}
                description={action.description}
                aria-label={action.description}
                data-repo-action={action.kind}
                className="inline-flex min-h-7 items-center gap-1.5 rounded-sm text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none pointer-coarse:min-h-11"
              >
                {Icon ? (
                  <Icon aria-hidden className="size-3.5" />
                ) : (
                  <BrandMark brand="github" className="size-3.5" />
                )}
                {action.label}
              </LinkHoverCard>
            );
          })}
        {!compact && project.links.live && (
          <LinkHoverCard
            href={project.links.live}
            previewTitle={project.title}
            description="Open the public project website"
            className="inline-flex min-h-7 items-center gap-1 rounded-sm font-medium hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none pointer-coarse:min-h-11"
          >
            <Globe aria-hidden className="size-3.5" />
            Live <ArrowUpRight aria-hidden className="size-3" />
          </LinkHoverCard>
        )}
      </div>
    </div>
  );
}

export function ProjectPreview({
  project,
  compact = false,
}: {
  project: PortfolioProject;
  compact?: boolean;
}) {
  const preview = getProjectPreview(project.slug);
  return (
    <div
      className={`relative isolate overflow-hidden border-border bg-muted/25 ${compact ? "aspect-[16/9] rounded-md border" : "aspect-[16/9] rounded-xl border"}`}
    >
      {preview?.kind === "screenshot" ? (
        <Image
          alt={`${project.title} · ${preview.label}`}
          src={preview.src}
          fill
          sizes={
            compact
              ? "(min-width: 1024px) 280px, (min-width: 640px) 220px, 100vw"
              : "(min-width: 1152px) 1088px, 100vw"
          }
          className="object-contain"
        />
      ) : preview?.kind === "repository" ? (
        <RepositoryArtwork project={project} compact={compact} />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <FolderCode aria-hidden className="size-12 text-muted-foreground" />
        </div>
      )}
    </div>
  );
}

export function ProjectListItem({
  project,
  heading: Heading = "h4",
}: {
  project: PortfolioProject;
  heading?: "h3" | "h4";
}) {
  const href = `/work/${project.slug}`;
  const preview = getProjectPreview(project.slug);
  const repo = getRepositoryRecord(project.slug);
  return (
    <li
      data-project-list-row=""
      className="group/project grid min-w-0 items-start gap-3 py-5 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:gap-5 lg:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)] lg:gap-6 group-data-[density=compact]/browser:grid-cols-1 group-data-[density=compact]/browser:py-3"
    >
      <LinkHoverCard
        href={href}
        previewTitle={project.title}
        description={project.summary}
        aria-label={`View ${project.title}`}
        data-project-thumbnail=""
        className="block min-w-0 rounded-md outline-none motion-safe:transition-[box-shadow] motion-safe:duration-500 hover:shadow-sm focus-visible:ring-2 focus-visible:ring-ring group-data-[density=compact]/browser:hidden"
      >
        <ProjectPreview project={project} compact />
      </LinkHoverCard>
      <div
        data-project-copy=""
        className="flex min-w-0 flex-col gap-2.5 sm:py-0.5"
      >
        <div className="min-w-0">
          <div className="mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
            <span>{project.status}</span>
            <span aria-hidden>·</span>
            <span>{project.year}</span>
            {preview?.kind === "repository" && (
              <span>· Repository illustration</span>
            )}
          </div>
          <Heading className="text-base font-semibold leading-snug">
            <LinkHoverCard
              href={href}
              previewTitle={project.title}
              description={project.summary}
              className="inline-flex max-w-full items-baseline gap-1.5 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="min-w-0 break-words">{project.title}</span>
              <ArrowRight
                aria-hidden
                className="size-3.5 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/project:translate-x-0.5"
              />
            </LinkHoverCard>
          </Heading>
          <p
            data-project-summary=""
            className="mt-1.5 text-sm leading-relaxed text-muted-foreground max-w-2xl"
          >
            {project.summary}
          </p>
          {project.links.live && (
            <LinkHoverCard
              href={project.links.live}
              previewTitle={project.title}
              className="mt-1 inline-flex min-w-0 max-w-full items-center gap-1 text-xs text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4"
            >
              <Globe aria-hidden className="size-3.5 shrink-0" />
              <span className="truncate">
                {new URL(project.links.live).hostname}
              </span>
              <ArrowUpRight aria-hidden className="size-3 shrink-0" />
            </LinkHoverCard>
          )}
        </div>
        <ul
          data-project-stack=""
          aria-label="Technology stack"
          className="flex flex-wrap items-center gap-1"
        >
          {project.stack.slice(0, 4).map((item) => {
            return (
              <li
                key={item}
                className="inline-flex items-center gap-1 rounded-sm border border-border bg-muted/25 px-1.5 py-0.5 text-[11px] font-medium"
              >
                <TechnologyMark technology={item} className="size-3" />
                {item}
              </li>
            );
          })}
          {project.stack.length > 4 && (
            <li>
              <LinkHoverCard
                href={`${href}#technology-stack`}
                previewTitle="Full technology stack"
                className="px-1 text-[11px] text-muted-foreground hover:underline"
              >
                +{project.stack.length - 4}
              </LinkHoverCard>
            </li>
          )}
        </ul>
        {repo && (
          <div data-project-repository="" className="pt-1">
            <RepositoryActions project={project} compact />
          </div>
        )}
        {preview?.kind === "repository" && (
          <span className="sr-only">
            Illustration of the public repository, not an application
            screenshot.
          </span>
        )}
      </div>
    </li>
  );
}

export function ProjectList({
  projects,
  label,
  heading = "h4",
}: {
  projects: readonly PortfolioProject[];
  label: string;
  heading?: "h3" | "h4";
}) {
  return (
    <ul aria-label={label} className="divide-y divide-border">
      {projects.map((project) => (
        <ProjectListItem
          key={project.slug}
          project={project}
          heading={heading}
        />
      ))}
    </ul>
  );
}
