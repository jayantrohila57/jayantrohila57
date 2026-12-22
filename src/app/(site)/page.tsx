import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { anchors } from "@/data/registry/anchors";
import { mainNav } from "@/data/registry/navigation";
import { pageRegistry } from "@/data/registry/pages";
import { siteConfig } from "@/data/registry/site";

const page = pageRegistry.home;
const [workAction, contactAction] = page.actions;

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8">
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
        </div>
      </div>
      <nav
        aria-labelledby={anchors.homeExplore}
        className="mt-12 border-y border-border sm:mt-16"
      >
        <SectionHeading
          id={anchors.homeExplore}
          className="px-3 pt-3 text-sm font-semibold sm:px-4"
        >
          {page.navLabel}
        </SectionHeading>
        <ul className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {mainNav.map((item) => (
            <li key={item.href}>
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
    </div>
  );
}
