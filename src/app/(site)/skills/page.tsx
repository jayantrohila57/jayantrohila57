import { ArrowUpRight, Code2 } from "lucide-react";
import type { Metadata } from "next";
import { BrandMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { SectionHeading } from "@/components/site/section-heading";
import { generateStaticPageMetadata } from "@/config/metadata";
import { brandForTechnology } from "@/data/registry/brands";
import { publicIdentity } from "@/data/registry/identity";
import { getSkillGroups, skillsPage } from "@/data/registry/skills";

export const metadata: Metadata = generateStaticPageMetadata("/skills");

export default function SkillsPage() {
  const groups = getSkillGroups();
  const total = groups.reduce((sum, group) => sum + group.skills.length, 0);
  return (
    <PageFrame
      outline={groups.map(({ id, title }) => ({ id, title }))}
      path={skillsPage.nav.href}
      title={skillsPage.nav.label}
      eyebrow={skillsPage.eyebrow}
      description={skillsPage.description}
      illustration="projects"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>
          <strong className="text-foreground font-semibold">{total}</strong>{" "}
          skills and technologies · {groups.length} categories
        </span>
        <LinkHoverCard
          href={publicIdentity.social.linkedin}
          previewTitle={skillsPage.sourceLabel}
          className="inline-flex items-center gap-1.5 font-medium hover:underline hover:underline-offset-4"
        >
          {skillsPage.sourceLabel}
          <ArrowUpRight aria-hidden className="size-3.5" />
        </LinkHoverCard>
      </div>
      {groups.map((group) => (
        <PageSection key={group.id} id={group.id} title={group.title}>
          <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
            {group.skills.map((skill) => {
              const brand = brandForTechnology(skill.title);
              return (
                <li key={skill.id} className="min-w-0 py-3">
                  <div className="flex min-w-0 items-baseline gap-2.5">
                    {brand ? (
                      <BrandMark brand={brand} className="size-4" />
                    ) : (
                      <Code2
                        aria-hidden
                        className="size-4 shrink-0 text-muted-foreground"
                      />
                    )}
                    <SectionHeading
                      id={skill.id}
                      as="h3"
                      className="text-sm font-semibold"
                    >
                      {skill.title}
                    </SectionHeading>
                  </div>
                  <div className="mt-1.5 pl-6.5">
                    {skill.listed && (
                      <p className="text-xs text-muted-foreground">
                        {skillsPage.profileLabel}
                      </p>
                    )}
                    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                      {skill.evidence.slice(0, 4).map((item) => (
                        <LinkHoverCard
                          key={item.href}
                          href={item.href}
                          previewTitle={item.label}
                          className="inline-flex items-center gap-1 rounded-sm text-xs text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        >
                          {item.label}
                          <ArrowUpRight
                            aria-hidden
                            className="size-3 shrink-0"
                          />
                        </LinkHoverCard>
                      ))}
                      {skill.evidence.length > 4 && (
                        <details
                          data-analytics-section={skill.id}
                          className="group/more text-xs text-muted-foreground"
                        >
                          <summary className="cursor-pointer font-medium hover:text-foreground">
                            +{skill.evidence.length - 4} more
                          </summary>
                          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                            {skill.evidence.slice(4).map((item) => (
                              <LinkHoverCard
                                key={item.href}
                                href={item.href}
                                previewTitle={item.label}
                                className="inline-flex items-center gap-1 hover:text-foreground hover:underline"
                              >
                                {item.label}
                                <ArrowUpRight aria-hidden className="size-3" />
                              </LinkHoverCard>
                            ))}
                          </div>
                        </details>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </PageSection>
      ))}
    </PageFrame>
  );
}
