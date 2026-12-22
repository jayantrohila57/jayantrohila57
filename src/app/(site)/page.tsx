import {
  ArrowRight,
  ArrowUpRight,
  FolderCode,
  NotebookPen,
} from "lucide-react";
import type { Metadata } from "next";
import { BrandMark } from "@/components/site/brand-mark";
import {
  FreelanceProcess,
  FreelanceServices,
  WorkflowCallToAction,
} from "@/components/site/freelance-sections";
import { HomeExplore } from "@/components/site/home-explore";
import { JsonLd } from "@/components/site/json-ld";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageSection } from "@/components/site/page-section";
import { pageSectionGap } from "@/components/site/page-section-styles";
import { PublicToolbox } from "@/components/site/profile-content";
import { ProjectList } from "@/components/site/project-list";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { generateStaticPageMetadata } from "@/config/metadata";
import { anchors } from "@/data/registry/anchors";
import { mainNav } from "@/data/registry/navigation";
import { pageRegistry } from "@/data/registry/pages";
import { siteConfig } from "@/data/registry/site";
import { getAllWorkProjects } from "@/data/registry/work";
import { getWritingPosts } from "@/data/registry/writing";
import {
  personStructuredData,
  websiteStructuredData,
} from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = generateStaticPageMetadata("/");

const page = pageRegistry.home;
const [contactAction, workAction, githubAction] = page.actions;

export default function HomePage() {
  const projects = getAllWorkProjects();
  const featured = projects.filter((project) => project.featured).slice(0, 3);
  const writingCount = getWritingPosts().length;
  return (
    <>
      <JsonLd data={[personStructuredData(), websiteStructuredData()]} />
      <section
        className="relative isolate flex min-h-[calc(100svh-4rem-1px)] flex-col overflow-hidden"
        aria-label="Introduction"
        data-analytics-context="hero"
      >
        <div
          aria-hidden="true"
          data-hero-grid=""
          className="pointer-events-none absolute inset-0 -z-10 [--hero-grid-line:color-mix(in_srgb,var(--foreground)_9%,transparent)] [background-image:linear-gradient(to_right,var(--hero-grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--hero-grid-line)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,#000_0%,#000_65%,transparent_100%)]"
        />
        <div className="mx-auto grid w-full max-w-6xl min-w-0 flex-1 content-center items-center gap-5 px-4 py-8 sm:gap-10 sm:py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:py-20">
          <div className="min-w-0 max-w-3xl">
            <p className="mb-5 flex items-center gap-2 font-mono text-[10px] min-[375px]:text-xs font-medium tracking-[.15em] text-muted-foreground uppercase">
              <span
                aria-hidden
                className="size-1.5 shrink-0 rounded-full bg-foreground/55"
              />{" "}
              {siteConfig.author.role} · {siteConfig.contact.location}
            </p>
            <SectionHeading
              as="h1"
              permalink={false}
              id={anchors.overview}
              className="text-[clamp(2.75rem,6vw,5rem)] leading-[1.02] font-semibold tracking-[-.055em] text-balance"
            >
              {siteConfig.author.name}
            </SectionHeading>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-foreground/85 sm:text-xl">
              {page.headline}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {page.supportingLine}
            </p>
            <div className="hero-actions mt-5 flex flex-wrap gap-2 sm:mt-8 sm:gap-2.5">
              <Button
                size="xl"
                render={
                  <LinkHoverCard
                    href={contactAction.destination.href}
                    previewTitle={contactAction.destination.label}
                  />
                }
              >
                {contactAction.label}{" "}
                <ArrowRight aria-hidden data-icon="inline-end" />
              </Button>
              <Button
                size="xl"
                variant="outline"
                render={
                  <LinkHoverCard
                    href={workAction.destination.href}
                    previewTitle={workAction.destination.label}
                  />
                }
              >
                {workAction.label}
              </Button>
              <Button
                size="xl"
                variant="outline"
                render={
                  <LinkHoverCard
                    href={githubAction.destination.href}
                    previewTitle={githubAction.destination.label}
                    description={githubAction.destination.description}
                  />
                }
              >
                <BrandMark brand="github" className="size-4" />
                {githubAction.label}
              </Button>
            </div>
            <nav
              aria-label="Explore my published work"
              className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 sm:mt-5 sm:gap-x-5"
            >
              {[
                {
                  icon: FolderCode,
                  count: projects.length,
                  label: page.portfolioProof.projects,
                  destination: mainNav[0],
                },
                {
                  icon: NotebookPen,
                  count: writingCount,
                  label: page.portfolioProof.writing,
                  destination: mainNav[1],
                },
              ].map(({ icon: Icon, count, label, destination }) => (
                <LinkHoverCard
                  key={destination.href}
                  href={destination.href}
                  previewTitle={destination.label}
                  description={destination.description}
                  className="group inline-flex min-h-10 items-center gap-2 rounded-md text-sm text-muted-foreground outline-none transition-colors duration-300 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon aria-hidden className="size-4 shrink-0" />
                  <span>
                    <strong className="font-semibold tabular-nums text-foreground">
                      {count}
                    </strong>{" "}
                    {label}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 shrink-0 opacity-70 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </LinkHoverCard>
              ))}
            </nav>
          </div>
          <link rel="preload" as="image" href="/identity/fuji-minimal.svg" />
          <div
            role="img"
            aria-label="Minimal line illustration of Mount Fuji with two drifting clouds"
            data-hero-fuji=""
            className="pointer-events-none mx-auto w-full min-w-0 max-w-2xl bg-foreground/75 [mask-image:url('/identity/fuji-minimal.svg')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] lg:ml-0 lg:justify-self-start"
          />
        </div>
      </section>
      <div
        className={cn(
          "mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-18 lg:px-8",
          pageSectionGap,
        )}
      >
        <PageSection id={anchors.homeServices} title={page.servicesTitle}>
          <p className="mb-4 text-sm text-muted-foreground">
            {page.servicesDescription}
          </p>
          <FreelanceServices />
        </PageSection>
        <PageSection id={anchors.homeWork} title={page.featuredTitle}>
          <p className="mb-4 text-sm text-muted-foreground">
            {page.featuredDescription}
          </p>
          <ProjectList
            label={page.featuredTitle}
            projects={featured}
            heading="h3"
          />
          <div className="mt-4 flex justify-center border-t border-border pt-4">
            <Button
              size="xl"
              variant="outline"
              render={
                <LinkHoverCard
                  href={mainNav[0].href}
                  previewTitle={page.viewAllProjects}
                />
              }
            >
              {page.viewAllProjects}{" "}
              <ArrowRight aria-hidden data-icon="inline-end" />
            </Button>
          </div>
        </PageSection>
        <PageSection id={anchors.homeEngineering} title={page.engineeringTitle}>
          <FreelanceProcess />
        </PageSection>
      </div>
      <WorkflowCallToAction />
      <div
        className={cn(
          "mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] px-4 pt-14 pb-12 sm:px-6 sm:pt-18 sm:pb-20 lg:px-8",
          pageSectionGap,
        )}
      >
        <PageSection id={anchors.homeTools} title={page.toolsTitle}>
          <PublicToolbox />
        </PageSection>
        <PageSection
          id={anchors.homeExplore}
          title={page.navLabel}
          aliases={[anchors.homeExperience, anchors.homeLab]}
        >
          <HomeExplore />
        </PageSection>
      </div>
    </>
  );
}
