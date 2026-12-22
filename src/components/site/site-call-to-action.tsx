import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LinkBrandMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteAvatar } from "@/components/site/site-avatar";
import { anchors } from "@/data/registry/anchors";
import { publicIdentity } from "@/data/registry/identity";
import { primaryContactLinks } from "@/data/registry/navigation-registry";
import { siteCallToAction as copy } from "@/data/registry/pages";

export function SiteCallToAction() {
  return (
    <section
      aria-labelledby={anchors.collaboration}
      className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8"
      data-site-cta=""
    >
      <div className="relative isolate overflow-hidden rounded-2xl border border-border bg-muted/45 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 [--cta-line:color-mix(in_srgb,var(--foreground)_9%,transparent)] [background-image:linear-gradient(to_right,var(--cta-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--cta-line)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,transparent_25%,black_100%)]"
        />
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-6 sm:px-10 sm:py-12">
          <div className="mb-4 flex items-center gap-2 rounded-full border border-border bg-background px-2 py-1 pr-3">
            <SiteAvatar className="size-7" />
            <span className="text-xs font-medium">{publicIdentity.name}</span>
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-muted-foreground"
            />
            <span className="text-xs text-muted-foreground">
              {copy.eyebrow}
            </span>
          </div>
          <SectionHeading
            id={anchors.collaboration}
            className="scroll-mt-44 justify-center text-2xl leading-[1.1] font-semibold tracking-tight text-balance outline-none sm:scroll-mt-52 sm:text-4xl lg:text-[2.75rem]"
          >
            {copy.title}
          </SectionHeading>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
            {copy.description}
          </p>
          <ul
            aria-label={copy.contactLabel}
            className="mt-4 sm:mt-7 grid w-full grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border text-left min-[820px]:grid-cols-4"
          >
            {primaryContactLinks.map((item) => (
              <li key={item.href} className="min-w-0 bg-background">
                <LinkHoverCard
                  href={item.href}
                  previewTitle={item.label}
                  description={item.description}
                  className="group flex min-h-11 sm:min-h-16 items-center gap-2 px-2 py-3 text-sm min-[420px]:px-3 font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:gap-3 sm:px-4"
                >
                  <LinkBrandMark href={item.href} className="size-5 shrink-0" />
                  <span className="min-w-0 flex-1">
                    {item.href.startsWith("mailto:") ? "Email" : item.label}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="hidden size-3.5 shrink-0 text-muted-foreground opacity-60 group-hover:opacity-100 min-[420px]:block"
                  />
                </LinkHoverCard>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap justify-center gap-x-5 text-sm">
            {[copy.contactPage, copy.secondary].map(
              ({ label, destination }) => (
                <LinkHoverCard
                  key={destination.href}
                  href={destination.href}
                  previewTitle={destination.label}
                  description={destination.description}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {label}
                  <ArrowRight aria-hidden className="size-3.5" />
                </LinkHoverCard>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
