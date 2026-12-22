import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Plus,
} from "lucide-react";
import { LinkBrandMark } from "@/components/site/brand-mark";
import {
  FooterAccordion,
  FooterZoneHeading,
  FooterZonePanel,
} from "@/components/site/footer-accordion";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteAvatar } from "@/components/site/site-avatar";
import { AccordionItem } from "@/components/ui/accordion";
import {
  anchors,
  footerGroupAnchor,
  footerSectionAnchor,
  footerZoneAnchor,
} from "@/data/registry/anchors";
import { homeNav, type NavItem } from "@/data/registry/navigation";
import {
  directoryNav,
  footerZones,
  publicDirectory,
} from "@/data/registry/navigation-registry";
import { shellCopy } from "@/data/registry/pages";
import { siteConfig } from "@/data/registry/site";

const focus =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const linkStyle = `group inline-flex min-h-6 min-w-0 max-w-full items-center gap-1 rounded-sm py-0.5 text-[13px] leading-[1.3] text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4 pointer-coarse:min-h-11 ${focus}`;
const visiblePerSection = 4;

function FooterLink({ item }: { item: NavItem }) {
  if (
    item.kind === "external" ||
    item.kind === "action" ||
    item.kind === "file"
  ) {
    return (
      <LinkHoverCard
        className={linkStyle}
        href={item.href}
        previewTitle={item.label}
        description={item.description}
        download={item.kind === "file" || undefined}
      >
        {item.kind === "external" &&
          item.category !== "activity" &&
          item.subcategory !== "published-posts" && (
            <LinkBrandMark href={item.href} className="size-3" />
          )}
        <span className="min-w-0 truncate">{item.label}</span>
        {item.kind === "file" ? (
          <ArrowDownToLine aria-hidden className="size-3 shrink-0 opacity-70" />
        ) : item.kind === "external" ? (
          <ArrowUpRight aria-hidden className="size-3 shrink-0 opacity-70" />
        ) : null}
      </LinkHoverCard>
    );
  }
  return (
    <LinkHoverCard
      className={linkStyle}
      href={item.href}
      previewTitle={item.label}
      description={item.description}
    >
      <span className="min-w-0 truncate">{item.label}</span>
    </LinkHoverCard>
  );
}

export function SiteFooter() {
  return (
    <footer id={anchors.footer} className="scroll-mt-16 bg-muted/25">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <LinkHoverCard
              href={homeNav.href}
              previewTitle={homeNav.label}
              description={homeNav.description}
              className={`inline-flex min-h-8 items-center gap-2 rounded-md ${focus}`}
            >
              <SiteAvatar />
              <span className="text-sm font-semibold">
                {siteConfig.author.name}
              </span>
            </LinkHoverCard>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {shellCopy.footerBio}
            </p>
          </div>
          {directoryNav && (
            <LinkHoverCard
              href={directoryNav.href}
              previewTitle={directoryNav.label}
              description={directoryNav.description}
              className={`inline-flex min-h-8 w-fit shrink-0 items-center gap-2 rounded-md border border-border bg-background px-3 text-sm font-medium hover:bg-muted pointer-coarse:min-h-11 ${focus}`}
            >
              Browse all {publicDirectory.length} public links{" "}
              <ArrowRight aria-hidden className="size-3.5" />
            </LinkHoverCard>
          )}
        </div>

        <nav aria-label="Footer sitemap">
          <FooterAccordion zoneIds={footerZones.map((zone) => zone.id)}>
            {footerZones.map((zone) => (
              <AccordionItem
                key={zone.id}
                value={zone.id}
                data-footer-zone={zone.id}
                className="border-0"
              >
                <FooterZoneHeading id={footerZoneAnchor(zone.id)}>
                  {zone.label}
                </FooterZoneHeading>
                <FooterZonePanel>
                  <div
                    className={
                      zone.groups.length > 2
                        ? "grid grid-cols-1 gap-x-7 gap-y-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-8"
                        : "grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2"
                    }
                  >
                    {zone.groups.map((group) => (
                      <section
                        key={group.id}
                        className="min-w-0"
                        aria-labelledby={footerGroupAnchor(group.id)}
                      >
                        <SectionHeading
                          as="h3"
                          permalink={false}
                          id={footerGroupAnchor(group.id)}
                          label={group.label}
                          className="mb-2.5 text-[13px] font-semibold tracking-tight"
                        >
                          <LinkHoverCard
                            href={group.overview.href}
                            previewTitle={group.label}
                            description={group.overview.description}
                            className={`inline-flex min-h-6 min-w-0 max-w-full items-center gap-1 rounded-sm hover:underline hover:underline-offset-4 pointer-coarse:min-h-11 ${focus}`}
                          >
                            <span className="min-w-0 truncate">
                              {group.label}
                            </span>
                            <ArrowRight
                              aria-hidden
                              className="size-3 shrink-0 text-muted-foreground"
                            />
                          </LinkHoverCard>
                        </SectionHeading>
                        <div
                          className={
                            group.sections.length > 2
                              ? "grid grid-cols-1 gap-x-5 gap-y-4 min-[400px]:grid-cols-2 md:grid-cols-1 xl:grid-cols-[repeat(auto-fit,minmax(8.75rem,1fr))]"
                              : "grid grid-cols-1 gap-x-5 gap-y-4 min-[400px]:grid-cols-2 md:grid-cols-1 lg:grid-cols-2"
                          }
                        >
                          {group.sections.map((section) => {
                            const more = section.links.slice(visiblePerSection);
                            return (
                              <div key={section.label} className="min-w-0">
                                <SectionHeading
                                  as="h4"
                                  permalink={false}
                                  id={footerSectionAnchor(group.id, section.id)}
                                  className="mb-0.5 font-mono text-[10px] leading-4 tracking-wide text-muted-foreground uppercase"
                                >
                                  {section.label}
                                </SectionHeading>
                                <ul>
                                  {section.links
                                    .slice(0, visiblePerSection)
                                    .map((item) => (
                                      <li key={item.href}>
                                        <FooterLink item={item} />
                                      </li>
                                    ))}
                                </ul>
                                {more.length > 0 && (
                                  <details className="group/more">
                                    <summary
                                      className={`flex min-h-6 w-fit cursor-pointer list-none items-center gap-1 rounded-sm text-xs font-medium hover:underline hover:underline-offset-4 pointer-coarse:min-h-11 [&::-webkit-details-marker]:hidden ${focus}`}
                                    >
                                      <Plus
                                        aria-hidden
                                        className="size-3 group-open/more:rotate-45"
                                      />
                                      <span className="group-open/more:hidden">
                                        Show {more.length} more
                                      </span>
                                      <span className="hidden group-open/more:inline">
                                        Show fewer
                                      </span>
                                      <span className="sr-only">
                                        {" "}
                                        in {section.label}
                                      </span>
                                    </summary>
                                    <ul>
                                      {more.map((item) => (
                                        <li key={item.href}>
                                          <FooterLink item={item} />
                                        </li>
                                      ))}
                                    </ul>
                                  </details>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    ))}
                  </div>
                </FooterZonePanel>
              </AccordionItem>
            ))}
          </FooterAccordion>
        </nav>

        <div
          id={anchors.footerSignoff}
          className="mt-4 scroll-mt-24 pb-3 sm:mt-6 sm:pb-4"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 1100 202"
            className="block h-auto w-full overflow-hidden font-sans font-black"
            data-footer-wordmark=""
          >
            <title>{siteConfig.author.name}</title>
            <text
              x="6"
              y="157"
              fontSize="176"
              textLength="1088"
              lengthAdjust="spacingAndGlyphs"
              vectorEffect="non-scaling-stroke"
              className="fill-none stroke-muted-foreground/35 stroke-1"
            >
              {siteConfig.author.name}
            </text>
          </svg>
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 py-2">
            <p className="text-xs leading-relaxed text-muted-foreground">
              © {new Date().getUTCFullYear()} {siteConfig.author.name}.{" "}
              {shellCopy.copyrightNotice}
            </p>
            <a href="#site-top" className={linkStyle}>
              Back to top <ArrowUp aria-hidden className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
