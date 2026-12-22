import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/site/brand-mark";
import { IndexLinks } from "@/components/site/index-links";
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
import { cn } from "@/lib/utils";

const page = pageRegistry.home;
const [workAction, contactAction, githubAction] = page.actions;

export default function HomePage() {
  const featured = getAllWorkProjects().filter((project) => project.featured);
  return (
    <div
      className={cn(
        "mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8",
        pageSectionGap,
      )}
    >
      <div className="max-w-3xl">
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
            {workAction.label} <ArrowRight aria-hidden data-icon="inline-end" />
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
      <PageSection id={anchors.homeWork} title={page.featuredTitle}>
        <p className="mb-4 text-sm text-muted-foreground">
          {page.featuredDescription}
        </p>
        <ProjectList label={page.featuredTitle} projects={featured} />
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
  );
}
