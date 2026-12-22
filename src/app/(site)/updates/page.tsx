import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { SectionHeading } from "@/components/site/section-heading";
import { Timeline, TimelineItem } from "@/components/site/timeline";
import { generateStaticPageMetadata } from "@/config/metadata";
import { pageRegistry } from "@/data/registry/pages";
import { getReleaseUpdates } from "@/data/registry/updates";

const page = pageRegistry.updates;
export const metadata: Metadata = generateStaticPageMetadata("/updates");

export default function UpdatesPage() {
  const updates = getReleaseUpdates();
  const groups = Map.groupBy(updates, (item) => item.date.slice(0, 7));
  const sections = [...groups.keys()].map((month) => ({
    id: `releases-${month}`,
    title: new Intl.DateTimeFormat("en-IN", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${month}-01T00:00:00Z`)),
  }));
  return (
    <PageFrame
      outline={sections}
      path={page.nav.href}
      title={page.nav.label}
      eyebrow={page.eyebrow}
      description={page.description}
      illustration="writing"
    >
      {[...groups.entries()].map(([month, entries]) => (
        <PageSection
          key={month}
          id={`releases-${month}`}
          title={new Intl.DateTimeFormat("en-IN", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          }).format(new Date(`${month}-01T00:00:00Z`))}
        >
          <Timeline dates="wide">
            {entries.map((entry) => (
              <TimelineItem
                key={entry.id}
                period={
                  <time dateTime={entry.date}>
                    {new Intl.DateTimeFormat("en-IN", {
                      dateStyle: "medium",
                      timeZone: "UTC",
                    }).format(new Date(`${entry.date}T00:00:00Z`))}
                  </time>
                }
              >
                <SectionHeading
                  as="h3"
                  id={entry.id}
                  className="text-base font-semibold"
                >
                  {entry.title}
                </SectionHeading>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {entry.summary}
                </p>
                <div className="mt-2 flex flex-wrap gap-4 text-xs">
                  {entry.project && (
                    <LinkHoverCard
                      href={`/work/${entry.project}`}
                      previewTitle={entry.project}
                      className="font-medium hover:underline hover:underline-offset-4"
                    >
                      Project details
                    </LinkHoverCard>
                  )}
                  {entry.links.map((link) => (
                    <LinkHoverCard
                      key={link.href}
                      href={link.href}
                      previewTitle={`Release ${link.title}`}
                      className="inline-flex items-center gap-1 font-medium hover:underline hover:underline-offset-4"
                    >
                      Release notes{" "}
                      <ArrowUpRight aria-hidden className="size-3" />
                    </LinkHoverCard>
                  ))}
                </div>
              </TimelineItem>
            ))}
          </Timeline>
        </PageSection>
      ))}
    </PageFrame>
  );
}
