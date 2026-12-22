import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  ChevronDown,
  Code2,
  FileText,
  GitFork,
  NotebookPen,
  UserRound,
} from "lucide-react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageIllustration } from "@/components/site/page-illustration";
import { Frame, FramePanel } from "@/components/ui/frame";
import { anchors } from "@/data/registry/anchors";
import { pageRegistry } from "@/data/registry/pages";
import { repositoryRecords } from "@/data/registry/repository-data";
import { getAllWorkProjects } from "@/data/registry/work";
import { getWritingPosts } from "@/data/registry/writing";

const { home } = pageRegistry;
const copy = home.explore;
const [writing, experience, skills, resume, openSource, about] = home.links;
const destinations = [
  { item: experience, Icon: BriefcaseBusiness },
  { item: skills, Icon: Code2 },
  { item: resume, Icon: FileText },
  { item: about, Icon: UserRound },
];

export function HomeExplore() {
  const posts = getWritingPosts();
  const projects = getAllWorkProjects();
  const featuredRepos = projects
    .filter(
      (project) =>
        project.featured &&
        repositoryRecords.some((repo) => repo.slug === project.slug),
    )
    .slice(0, 2);

  return (
    <nav aria-labelledby={anchors.homeExplore} data-home-explore="">
      <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {copy.intro}
      </p>
      <div className="sm:hidden">
        <ul className="divide-y divide-border border-y border-border">
          {[
            {
              item: writing,
              Icon: NotebookPen,
              count: posts.length,
              label: copy.articlesLabel,
              recent: posts.slice(0, 2).map((post) => ({
                title: post.title,
                href: `/writing/${post.slug}`,
                description: post.summary,
              })),
            },
            {
              item: openSource,
              Icon: GitFork,
              count: repositoryRecords.length,
              label: copy.repoCountLabel,
              recent: featuredRepos.map((project) => ({
                title: project.title,
                href: `/work/${project.slug}`,
                description: project.summary,
              })),
            },
          ].map(({ item, Icon, count, label, recent }) => (
            <li key={item.href} className="py-1">
              <div className="flex min-w-0 items-center gap-2">
                <LinkHoverCard
                  href={item.href}
                  previewTitle={item.label}
                  description={item.description}
                  className="flex min-h-14 flex-1 items-center gap-3"
                >
                  <span className="site-tile-icon size-8">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">
                      {item.label}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {count} {label}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 text-muted-foreground"
                  />
                </LinkHoverCard>
              </div>
              <details className="group/mobile-explore ms-11">
                <summary className="flex min-h-9 cursor-pointer items-center gap-1.5 text-xs text-muted-foreground list-none">
                  {item.href === writing.href
                    ? copy.latestLabel
                    : copy.repositoriesLabel}
                  <ChevronDown
                    aria-hidden
                    className="size-3.5 group-open/mobile-explore:rotate-180"
                  />
                </summary>
                <ul className="border-s border-border ps-3">
                  {recent.map((link) => (
                    <li key={link.href}>
                      <LinkHoverCard
                        href={link.href}
                        previewTitle={link.title}
                        description={link.description}
                        className="flex min-h-11 items-center gap-2 text-xs font-medium"
                      >
                        {link.title}
                        <ArrowUpRight
                          aria-hidden
                          className="size-3 shrink-0 text-muted-foreground"
                        />
                      </LinkHoverCard>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      </div>
      <Frame
        data-mobile-explore-frame=""
        className="hidden border border-border p-1.5 sm:flex"
      >
        <div className="grid gap-1.5 md:grid-cols-2">
          <FramePanel className="explore-feature group/explore flex min-w-0 flex-col p-5 sm:p-6">
            <div className="explore-feature-top">
              <div className="min-w-0">
                <span className="explore-feature-icon">
                  <NotebookPen aria-hidden className="size-5" />
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                  {writing.label}
                </h3>
                <p className="explore-feature-description mt-2 text-sm leading-relaxed text-muted-foreground">
                  {copy.writingDescription}
                </p>
                <p className="mt-3 text-xs text-muted-foreground">
                  <strong className="font-semibold tabular-nums text-foreground">
                    {posts.length}
                  </strong>{" "}
                  {copy.articlesLabel}
                </p>
              </div>
              <div aria-hidden className="explore-feature-art">
                <PageIllustration kind="writing" />
              </div>
            </div>
            <div className="explore-feature-recent mt-5 border-t border-border pt-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {copy.latestLabel}
              </p>
              <ul className="grid gap-1">
                {posts.slice(0, 2).map((post) => (
                  <li key={post.slug}>
                    <LinkHoverCard
                      href={`/writing/${post.slug}`}
                      previewTitle={post.title}
                      description={post.summary}
                      className="explore-feature-link"
                    >
                      <BookOpen
                        aria-hidden
                        className="size-4 shrink-0 text-muted-foreground"
                      />
                      <span className="flex-1 text-sm font-medium leading-snug">
                        {post.title}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-3.5 shrink-0 text-muted-foreground"
                      />
                    </LinkHoverCard>
                  </li>
                ))}
              </ul>
            </div>
            <LinkHoverCard
              href={writing.href}
              previewTitle={writing.label}
              description={writing.description}
              className="explore-feature-cta mt-auto"
            >
              {copy.seeWriting}
              <ArrowRight aria-hidden className="size-4" />
            </LinkHoverCard>
          </FramePanel>
          <FramePanel className="explore-feature group/explore flex min-w-0 flex-col p-5 sm:p-6">
            <div className="explore-feature-top">
              <div className="min-w-0">
                <span className="explore-feature-icon">
                  <GitFork aria-hidden className="size-5" />
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                  {openSource.label}
                </h3>
                <p className="explore-feature-description mt-2 text-sm leading-relaxed text-muted-foreground">
                  {copy.openSourceDescription}
                </p>
                <p className="mt-3 text-xs text-muted-foreground">
                  <strong className="font-semibold tabular-nums text-foreground">
                    {repositoryRecords.length}
                  </strong>{" "}
                  {copy.repoCountLabel}
                </p>
              </div>
              <div aria-hidden className="explore-feature-art">
                <PageIllustration kind="projects" />
              </div>
            </div>
            <div className="explore-feature-recent mt-5 border-t border-border pt-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {copy.repositoriesLabel}
              </p>
              <ul className="grid gap-1">
                {featuredRepos.map((project) => (
                  <li key={project.slug}>
                    <LinkHoverCard
                      href={`/work/${project.slug}`}
                      previewTitle={project.title}
                      description={project.summary}
                      className="explore-feature-link"
                    >
                      <Code2
                        aria-hidden
                        className="size-4 shrink-0 text-muted-foreground"
                      />
                      <span className="flex-1 text-sm font-medium leading-snug">
                        {project.title}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-3.5 shrink-0 text-muted-foreground"
                      />
                    </LinkHoverCard>
                  </li>
                ))}
              </ul>
            </div>
            <LinkHoverCard
              href={openSource.href}
              previewTitle={openSource.label}
              description={openSource.description}
              className="explore-feature-cta mt-auto"
            >
              {copy.seeRepositories}
              <ArrowRight aria-hidden className="size-4" />
            </LinkHoverCard>
          </FramePanel>
        </div>
      </Frame>
      <h3 className="mt-8 mb-3 text-base font-semibold tracking-tight">
        {copy.backgroundLabel}
      </h3>
      <ul className="explore-background-grid">
        {destinations.map(({ item, Icon }) => (
          <li key={item.href} className="min-w-0">
            <LinkHoverCard
              href={item.href}
              previewTitle={item.label}
              description={item.description}
              className="explore-background-link group"
            >
              <span className="explore-feature-icon">
                <Icon aria-hidden className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">
                  {item.label}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </LinkHoverCard>
          </li>
        ))}
      </ul>
    </nav>
  );
}
