import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Plus,
  Rss,
} from "lucide-react";
import { cacheLife } from "next/cache";
import { LinkBrandMark } from "@/components/site/brand-mark";
import { FooterGroupDisclosure } from "@/components/site/footer-group-disclosure";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { NewsletterSignup } from "@/components/site/newsletter-signup";
import {
  CollapsibleSection,
  SectionAccordion,
} from "@/components/site/section-accordion";
import { SectionHeading } from "@/components/site/section-heading";
import { CookieSettings } from "@/components/site/site-analytics";
import { SiteAvatar } from "@/components/site/site-avatar";
import { ThemePicker } from "@/components/site/site-preferences";
import {
  anchors,
  footerGroupAnchor,
  footerSectionAnchor,
  footerZoneAnchor,
} from "@/data/registry/anchors";
import { publicIdentity } from "@/data/registry/identity";
import { legalLinks, rssNav } from "@/data/registry/legal";
import {
  directContactNav,
  homeNav,
  type NavItem,
} from "@/data/registry/navigation";
import {
  directoryNav,
  footerZones,
  publicDirectory,
} from "@/data/registry/navigation-registry";
import { shellCopy } from "@/data/registry/pages";
import { siteConfig } from "@/data/registry/site";
import { newsletterStorageAvailable } from "@/lib/newsletter/store";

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
        <span className="min-w-0 [overflow-wrap:anywhere] lg:truncate">
          {item.label}
        </span>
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
      <span className="min-w-0 [overflow-wrap:anywhere] lg:truncate">
        {item.label}
      </span>
    </LinkHoverCard>
  );
}

export async function SiteFooter() {
  "use cache";
  cacheLife("days");
  return (
    <footer
      id={anchors.footer}
      data-site-footer=""
      className="scroll-mt-16 border-t border-border bg-muted/25"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="footer-intro grid gap-7 pt-8 pb-7 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-x-10">
          <div className="footer-brand min-w-0">
            <LinkHoverCard
              href={homeNav.href}
              previewTitle={homeNav.label}
              description={homeNav.description}
              className={`inline-flex min-h-8 items-center gap-2 rounded-md ${focus}`}
            >
              <SiteAvatar className="size-8" />
              <span className="text-base font-semibold">
                {siteConfig.author.name}
              </span>
            </LinkHoverCard>
            <p className="mt-2 max-w-64 text-sm leading-relaxed text-muted-foreground">
              {shellCopy.footerBio}
            </p>
            {directoryNav && (
              <LinkHoverCard
                href={directoryNav.href}
                previewTitle={directoryNav.label}
                description={directoryNav.description}
                className={`mt-3 inline-flex min-h-7 w-fit items-center gap-1.5 rounded-sm text-xs font-medium hover:underline hover:underline-offset-4 pointer-coarse:min-h-11 ${focus}`}
              >
                Browse all {publicDirectory.length} public links
                <ArrowRight aria-hidden className="size-3.5" />
              </LinkHoverCard>
            )}
          </div>

          <div className="footer-contact min-w-0">
            <h2 className="mb-2 text-sm font-semibold">
              {shellCopy.footerContactLabel}
            </h2>
            <address className="grid gap-1 text-sm not-italic">
              {directContactNav.map((item) => (
                <LinkHoverCard
                  key={item.href}
                  href={item.href}
                  previewTitle={item.label}
                  description={item.description}
                  className={`flex min-h-6 min-w-0 items-center gap-2 rounded-sm text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4 pointer-coarse:min-h-11 ${focus}`}
                >
                  <LinkBrandMark href={item.href} className="size-4" />
                  <span className="min-w-0 [overflow-wrap:anywhere] text-xs">
                    {item.href.startsWith("https://wa.me/") ? (
                      <>
                        <span className="sm:hidden">{item.label}</span>
                        <span className="hidden sm:inline">
                          {item.description}
                        </span>
                      </>
                    ) : (
                      item.description
                    )}
                  </span>
                </LinkHoverCard>
              ))}
              <div className="flex min-h-6 min-w-0 items-center gap-2 text-muted-foreground">
                <MapPin aria-hidden className="size-4 shrink-0" />
                <span className="text-xs">{publicIdentity.location}</span>
              </div>
            </address>
          </div>
          <div className="footer-newsletter min-w-0 sm:col-span-2 lg:col-span-1">
            <NewsletterSignup available={newsletterStorageAvailable()} />
          </div>
        </div>

        <nav aria-label="Footer sitemap" className="footer-sitemap">
          <SectionAccordion
            variant="footer"
            sectionIds={footerZones.map((zone) => footerZoneAnchor(zone.id))}
          >
            {footerZones.map((zone) => (
              <CollapsibleSection
                key={zone.id}
                id={footerZoneAnchor(zone.id)}
                title={zone.label}
                variant="footer"
              >
                <div
                  className={
                    zone.id === "profiles"
                      ? "footer-zone-groups grid grid-cols-1 items-start gap-x-7 gap-y-6 sm:grid-cols-2 lg:grid-cols-4"
                      : "footer-zone-groups grid grid-cols-1 items-start gap-x-7 gap-y-6 lg:grid-cols-2"
                  }
                >
                  {zone.groups.map((group) => (
                    <section
                      key={group.id}
                      className={
                        group.id === "social"
                          ? "min-w-0 sm:col-span-2 lg:col-span-2"
                          : "min-w-0"
                      }
                      aria-labelledby={footerGroupAnchor(group.id)}
                    >
                      <FooterGroupDisclosure
                        id={footerGroupAnchor(group.id)}
                        label={group.label}
                        count={group.sections.reduce(
                          (total, section) => total + section.links.length,
                          0,
                        )}
                        heading={
                          <SectionHeading
                            as="h3"
                            permalink={false}
                            id={footerGroupAnchor(group.id)}
                            label={group.label}
                            className="footer-group-heading mb-2.5 text-sm font-semibold tracking-tight"
                          >
                            <LinkHoverCard
                              href={group.overview.href}
                              previewTitle={group.label}
                              description={group.overview.description}
                              className={`inline-flex min-h-6 min-w-0 max-w-full items-center gap-1 rounded-sm hover:underline hover:underline-offset-4 pointer-coarse:min-h-11 ${focus}`}
                            >
                              <span className="min-w-0 [overflow-wrap:anywhere] lg:truncate">
                                {group.label}
                              </span>
                              <ArrowRight
                                aria-hidden
                                className="size-3 shrink-0 text-muted-foreground"
                              />
                            </LinkHoverCard>
                          </SectionHeading>
                        }
                      >
                        <div
                          className={
                            group.columns.length > 1
                              ? "grid grid-cols-1 items-start gap-x-7 gap-y-4 min-[480px]:grid-cols-2"
                              : "grid grid-cols-1"
                          }
                        >
                          {group.columns.map((column) => (
                            <div
                              key={column[0]?.id}
                              className="grid min-w-0 gap-4"
                            >
                              {column.map((section) => {
                                const more =
                                  section.links.slice(visiblePerSection);
                                return (
                                  <div key={section.label} className="min-w-0">
                                    <SectionHeading
                                      as="h4"
                                      permalink={false}
                                      id={footerSectionAnchor(
                                        group.id,
                                        section.id,
                                      )}
                                      className="mb-1 text-xs font-medium leading-4 text-muted-foreground"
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
                                      <details
                                        data-analytics-section={footerSectionAnchor(
                                          group.id,
                                          section.id,
                                        )}
                                        className="group/more"
                                      >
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
                          ))}
                        </div>
                      </FooterGroupDisclosure>
                    </section>
                  ))}
                </div>
              </CollapsibleSection>
            ))}
          </SectionAccordion>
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
          <div className="footer-bottom flex flex-wrap items-center justify-between gap-x-5 gap-y-1 py-2">
            <p className="text-xs leading-relaxed text-muted-foreground">
              © {new Date().getUTCFullYear()} {siteConfig.author.name}.{" "}
              {shellCopy.copyrightNotice}
            </p>
            <nav
              aria-label="Legal and subscription links"
              className="flex flex-wrap items-center gap-x-4"
            >
              {legalLinks.map((item) => (
                <FooterLink key={item.href} item={item} />
              ))}
              <CookieSettings />
            </nav>
            <div className="flex items-center gap-1">
              <ThemePicker
                label="Footer appearance"
                analyticsContext="footer"
              />
              <a
                href={rssNav.href}
                aria-label={rssNav.label}
                title={rssNav.label}
                className={`grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground pointer-coarse:size-11 ${focus}`}
              >
                <Rss aria-hidden className="size-4" />
              </a>
              <LinkHoverCard
                href={publicIdentity.social.github}
                previewTitle="GitHub"
                aria-label="GitHub profile"
                className={`grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground pointer-coarse:size-11 ${focus}`}
              >
                <LinkBrandMark
                  href={publicIdentity.social.github}
                  className="size-4"
                />
              </LinkHoverCard>
              <a
                href="#site-top"
                aria-label="Back to top"
                title="Back to top"
                className={`grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground pointer-coarse:size-11 ${focus}`}
              >
                <ArrowUp aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
