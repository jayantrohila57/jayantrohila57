import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { BrandMark } from "@/components/site/brand-mark";
import { IndexLinks } from "@/components/site/index-links";
import { JsonLd } from "@/components/site/json-ld";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageSection } from "@/components/site/page-section";
import { pageSectionGap } from "@/components/site/page-section-styles";
import {
  EngineeringPractices,
  PublicToolbox,
} from "@/components/site/profile-content";
import { ProjectList } from "@/components/site/project-list";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { generateStaticPageMetadata } from "@/config/metadata";
import { anchors, experienceAnchor } from "@/data/registry/anchors";
import { experienceRecords } from "@/data/registry/experience-data";
import { experienceNav } from "@/data/registry/navigation";
import { pageRegistry } from "@/data/registry/pages";
import {
  publicLabSlugs,
  publicProjectLinks,
} from "@/data/registry/profile-content";
import { siteConfig } from "@/data/registry/site";
import { getAllWorkProjects } from "@/data/registry/work";
import {
  personStructuredData,
  websiteStructuredData,
} from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = generateStaticPageMetadata("/");

const page = pageRegistry.home;
const [workAction, contactAction, githubAction] = page.actions;

export default function HomePage() {
  const featured = getAllWorkProjects().filter((project) => project.featured);
  return (
    <>
      <JsonLd data={[personStructuredData(), websiteStructuredData()]} />
      <section
        className="relative isolate overflow-hidden"
        aria-label="Introduction"
        data-analytics-context="hero"
      >
        <div
          aria-hidden="true"
          data-hero-grid=""
          className="pointer-events-none absolute inset-0 -z-10 [--hero-grid-line:color-mix(in_srgb,var(--foreground)_9%,transparent)] [background-image:linear-gradient(to_right,var(--hero-grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--hero-grid-line)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,#000_0%,#000_65%,transparent_100%)]"
        />
        <div className="mx-auto grid w-full max-w-6xl min-w-0 items-center gap-8 px-4 pt-14 pb-8 sm:px-6 sm:pt-16 sm:pb-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-8 lg:px-8 lg:pt-20 lg:pb-16">
          <div className="min-w-0 max-w-3xl">
            <p className="mb-4 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[.15em] text-muted-foreground uppercase">
              <span
                aria-hidden
                className="size-1.5 rounded-full bg-foreground/55"
              />{" "}
              {siteConfig.author.role} · {siteConfig.contact.location}
            </p>
            <SectionHeading
              as="h1"
              permalink={false}
              id={anchors.overview}
              className="text-5xl leading-none font-semibold tracking-[-.055em] text-balance sm:text-7xl"
            >
              {siteConfig.author.name}
            </SectionHeading>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
              {page.headline}
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {page.supportingLine}
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Button
                size="xl"
                render={
                  <LinkHoverCard
                    href={workAction.destination.href}
                    previewTitle={workAction.destination.label}
                  />
                }
              >
                {workAction.label}{" "}
                <ArrowRight aria-hidden data-icon="inline-end" />
              </Button>
              <Button
                size="xl"
                variant="outline"
                render={
                  <LinkHoverCard
                    href={contactAction.destination.href}
                    previewTitle={contactAction.destination.label}
                  />
                }
              >
                {contactAction.label}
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
          </div>
          <link rel="preload" as="image" href="/identity/fuji-minimal.svg" />
          <div
            role="img"
            aria-label="Minimal line illustration of Mount Fuji with two drifting clouds"
            data-hero-fuji=""
            className="pointer-events-none mx-auto aspect-[16/5] w-full min-w-0 max-w-5xl bg-foreground/75 [mask-image:url('/identity/fuji-minimal.svg')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] lg:justify-self-end"
          />
        </div>
      </section>
      <div
        className={cn(
          "mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8",
          pageSectionGap,
        )}
      >
        <PageSection id={anchors.homeWork} title={page.featuredTitle}>
          <p className="mb-4 text-sm text-muted-foreground">
            {page.featuredDescription}
          </p>
          <ProjectList
            label={page.featuredTitle}
            projects={featured}
            heading="h3"
          />
        </PageSection>
        <PageSection id={anchors.homeExperience} title={page.experienceTitle}>
          <IndexLinks
            label={page.experienceTitle}
            items={experienceRecords.slice(0, 2).map((entry) => ({
              title: entry.organization,
              href: `${experienceNav.href}#${experienceAnchor(entry.organization)}`,
              description: `${entry.title} · ${entry.period}`,
            }))}
          />
          <LinkHoverCard
            href={experienceNav.href}
            previewTitle={experienceNav.label}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            {experienceNav.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </LinkHoverCard>
        </PageSection>
        <PageSection id={anchors.homeEngineering} title={page.engineeringTitle}>
          <EngineeringPractices />
        </PageSection>
        <PageSection id={anchors.homeTools} title={page.toolsTitle}>
          <PublicToolbox />
        </PageSection>
        <PageSection id={anchors.homeLab} title={page.labTitle}>
          <IndexLinks
            label={page.labTitle}
            items={publicProjectLinks(publicLabSlugs)}
          />
        </PageSection>
        <PageSection id={anchors.homeExplore} title={page.navLabel}>
          <nav
            aria-labelledby={anchors.homeExplore}
            className="border-y border-border"
          >
            <ul className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
              {page.links.map((item) => (
                <li key={item.href} className="bg-background">
                  <LinkHoverCard
                    href={item.href}
                    previewTitle={item.label}
                    description={item.description}
                    className="group flex min-h-22 flex-col justify-center gap-1 px-3 outline-none hover:bg-muted/55 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-4"
                  >
                    <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                      {item.label}
                      <ArrowUpRight
                        aria-hidden
                        className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      />
                    </span>
                    <span className="text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </span>
                  </LinkHoverCard>
                </li>
              ))}
            </ul>
          </nav>
        </PageSection>
      </div>
    </>
  );
}
