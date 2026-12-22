import {
  ArrowUpRight,
  CalendarDays,
  GitBranch,
  GitFork,
  GitPullRequest,
  PackageCheck,
  Scale,
} from "lucide-react";
import type { Metadata } from "next";
import { LinkBrandMark } from "@/components/site/brand-mark";
import { IndexLinks } from "@/components/site/index-links";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFacts } from "@/components/site/page-facts";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { SectionHeading } from "@/components/site/section-heading";
import { generateStaticPageMetadata } from "@/config/metadata";
import {
  contributionHistoryHref,
  contributionRecords,
  publicMergedPullRequestCount,
} from "@/data/registry/contribution-data";
import {
  communityRecords,
  distributionRecords,
  distributionSnapshotDate,
} from "@/data/registry/distribution-data";
import { updatesNav } from "@/data/registry/navigation";
import { pageRegistry } from "@/data/registry/pages";
import {
  repositoryRecords,
  repositorySnapshotDate,
} from "@/data/registry/repository-data";
import { getReleaseUpdates } from "@/data/registry/updates";
import { getAllWorkProjects } from "@/data/registry/work";

const page = pageRegistry.openSource;
export const metadata: Metadata = generateStaticPageMetadata("/open-source");

export default function OpenSourcePage() {
  const projects = getAllWorkProjects();
  const licensed = repositoryRecords.filter((repo) => repo.license).length;
  const releases = getReleaseUpdates();
  return (
    <PageFrame
      path={page.nav.href}
      title={page.nav.label}
      eyebrow={page.eyebrow}
      description={page.description}
      illustration="projects"
    >
      <PageFacts
        items={[
          {
            label: "Public repositories",
            value: repositoryRecords.length,
            icon: GitFork,
          },
          { label: "Identified licenses", value: licensed, icon: Scale },
          {
            label: "Verified releases",
            value: releases.length,
            icon: PackageCheck,
          },
          {
            label: "Merged pull requests",
            value: publicMergedPullRequestCount,
            icon: GitPullRequest,
          },
        ]}
      />
      <PageSection id="public-repositories" title={page.sectionTitle}>
        <p className="mb-3 text-xs text-muted-foreground">
          {page.snapshotLabel} ·{" "}
          <time dateTime={repositorySnapshotDate}>
            {repositorySnapshotDate}
          </time>
        </p>
        <ul
          data-repository-index=""
          className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2"
        >
          {repositoryRecords.map((repo) => {
            const project = projects.find((item) => item.slug === repo.slug);
            return (
              <li
                key={repo.slug}
                className="site-link-tile min-w-0 bg-background p-5 last:nth-[odd]:sm:col-span-2"
              >
                <SectionHeading
                  id={`repository-${repo.slug}`}
                  as="h3"
                  className="mb-1.5 text-sm font-semibold"
                >
                  {project?.title ?? repo.name}
                </SectionHeading>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project?.summary}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1">
                      <GitBranch aria-hidden className="size-3.5" />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Scale aria-hidden className="size-3.5" />
                    {repo.license ?? page.unlistedLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays aria-hidden className="size-3.5" />
                    Last push{" "}
                    <time dateTime={repo.lastPushOn}>{repo.lastPushOn}</time>
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 text-xs font-medium">
                  <LinkHoverCard
                    href={`/work/${repo.slug}`}
                    previewTitle={project?.title ?? repo.name}
                    className="inline-flex min-h-11 items-center gap-1 hover:underline hover:underline-offset-4 sm:min-h-0"
                  >
                    Project details{" "}
                    <ArrowUpRight aria-hidden className="size-3" />
                  </LinkHoverCard>
                  <LinkHoverCard
                    href={repo.href}
                    previewTitle={repo.name}
                    className="inline-flex min-h-11 items-center gap-1 hover:underline hover:underline-offset-4 sm:min-h-0"
                  >
                    <LinkBrandMark href={repo.href} className="size-3.5" />
                    Source <ArrowUpRight aria-hidden className="size-3" />
                  </LinkHoverCard>
                </div>
              </li>
            );
          })}
        </ul>
      </PageSection>
      <PageSection id="merged-contributions" title={page.contributionsTitle}>
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          {page.contributionsDescription}{" "}
          <strong className="font-medium text-foreground">
            {contributionRecords.length}
          </strong>{" "}
          curated entries from {publicMergedPullRequestCount} public merged pull
          requests.{" "}
          <a
            href={contributionHistoryHref}
            className="font-medium underline underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            View all on GitHub
          </a>
          .
        </p>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {projects.map((project) => {
            const records = contributionRecords.filter(
              (entry) => entry.slug === project.slug,
            );
            if (!records.length) return null;
            return (
              <section key={project.slug} className="min-w-0">
                <SectionHeading
                  id={`contributions-${project.slug}`}
                  as="h3"
                  className="mb-2 text-sm font-semibold"
                >
                  {project.title}
                </SectionHeading>
                <ul className="space-y-1">
                  {records.slice(0, 4).map((entry) => (
                    <li key={entry.href}>
                      <LinkHoverCard
                        href={entry.href}
                        previewTitle={entry.title}
                        description={entry.mergedOn}
                        className="flex min-w-0 items-center gap-1 text-sm text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4"
                      >
                        <span className="min-w-0 truncate">{entry.title}</span>
                        <ArrowUpRight aria-hidden className="size-3 shrink-0" />
                      </LinkHoverCard>
                      <time
                        dateTime={entry.mergedOn}
                        className="block text-[11px] text-muted-foreground"
                      >
                        {entry.mergedOn}
                      </time>
                    </li>
                  ))}
                </ul>
                {records.length > 4 && (
                  <details
                    data-analytics-section={`contributions-${project.slug}`}
                    className="mt-2 text-xs text-muted-foreground"
                  >
                    <summary className="cursor-pointer font-medium hover:text-foreground">
                      Show {records.length - 4} more merged changes
                    </summary>
                    <ul className="mt-2 space-y-1">
                      {records.slice(4).map((entry) => (
                        <li key={entry.href}>
                          <LinkHoverCard
                            href={entry.href}
                            previewTitle={entry.title}
                            description={entry.mergedOn}
                            className="flex min-w-0 items-center gap-1 text-sm hover:text-foreground hover:underline hover:underline-offset-4"
                          >
                            <span className="min-w-0 truncate">
                              {entry.title}
                            </span>
                            <ArrowUpRight
                              aria-hidden
                              className="size-3 shrink-0"
                            />
                          </LinkHoverCard>
                          <time
                            dateTime={entry.mergedOn}
                            className="block text-[11px]"
                          >
                            {entry.mergedOn}
                          </time>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </section>
            );
          })}
        </div>
      </PageSection>
      <PageSection id="distribution" title={page.releasesTitle}>
        <p className="mb-4 text-xs text-muted-foreground">
          Registry metrics checked{" "}
          <time dateTime={distributionSnapshotDate}>
            {distributionSnapshotDate}
          </time>
          . Downloads are not unique users.
        </p>
        <ul className="divide-y divide-border">
          {distributionRecords.map((record) => (
            <li
              key={record.slug}
              className="grid min-w-0 gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6"
            >
              <div className="min-w-0">
                <LinkHoverCard
                  href={record.href}
                  previewTitle={record.title}
                  className="inline-flex items-center gap-2 font-semibold hover:underline hover:underline-offset-4"
                >
                  <LinkBrandMark href={record.href} className="size-5" />
                  {record.title}
                  <ArrowUpRight aria-hidden className="size-3.5" />
                </LinkHoverCard>
                <p className="mt-1 text-xs text-muted-foreground">
                  {record.platform} · v{record.version} · {record.requirement} ·{" "}
                  {record.license}
                </p>
                <div className="mt-3 overflow-x-auto rounded-md border border-border bg-muted/30 px-3 py-2 font-mono text-xs">
                  <code>{record.installCommand}</code>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Published{" "}
                  <time dateTime={record.releasedOn}>{record.releasedOn}</time>
                  {" · "}
                  <LinkHoverCard
                    href={`/work/${record.slug}`}
                    previewTitle={record.title}
                    className="hover:underline"
                  >
                    Project details
                  </LinkHoverCard>
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-2xl font-semibold tabular-nums">
                  {record.metric.value.toLocaleString("en-US")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {record.metric.label}
                </p>
                <a
                  href={record.evidenceHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-[11px] text-muted-foreground underline-offset-4 hover:underline"
                >
                  {record.metric.period}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <IndexLinks
          label="Release history"
          items={[
            {
              title: updatesNav.label,
              href: updatesNav.href,
              description: updatesNav.description,
            },
          ]}
        />
      </PageSection>
      <PageSection id="community-contributions" title={page.communityTitle}>
        <IndexLinks
          label={page.communityTitle}
          items={communityRecords.map((record) => ({
            title: record.title,
            href: record.href,
            description: record.description,
            meta: `${record.platform} · ${record.publishedOn}`,
          }))}
        />
      </PageSection>
    </PageFrame>
  );
}
