import { Fragment, type ReactNode } from "react";
import { JsonLd } from "@/components/site/json-ld";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import {
  PageIllustration,
  type PageIllustrationKind,
} from "@/components/site/page-illustration";
import { type OutlineItem, PageOutline } from "@/components/site/page-outline";
import { pageSectionGap } from "@/components/site/page-section-styles";
import { SectionHeading } from "@/components/site/section-heading";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { anchors } from "@/data/registry/anchors";
import { pageOutlines } from "@/data/registry/page-outlines";
import {
  breadcrumbListStructuredData,
  getBreadcrumbs,
} from "@/lib/breadcrumbs";
import { cn } from "@/lib/utils";

export function PageFrame({
  path,
  title,
  eyebrow,
  description,
  children,
  aside,
  illustration,
  variant = "standard",
  outline,
}: {
  path: string;
  title: string;
  eyebrow: string;
  description: string;
  children?: ReactNode;
  aside?: ReactNode;
  illustration?: PageIllustrationKind;
  variant?: "standard" | "reading";
  outline?: readonly OutlineItem[];
}) {
  const crumbs = getBreadcrumbs(path);
  const sections = outline ?? pageOutlines[path];
  const backgroundGrid = variant === "standard";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-4 pb-10 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8">
      {crumbs.length >= 2 && (
        <JsonLd data={breadcrumbListStructuredData(crumbs)} />
      )}
      <Breadcrumb data-analytics-context="breadcrumb">
        <BreadcrumbList className="min-w-0 gap-2">
          {crumbs.map((crumb, i) => (
            <Fragment key={crumb.href ?? crumb.label}>
              {i > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem className="min-w-0">
                {i < crumbs.length - 1 && crumb.href ? (
                  <BreadcrumbLink
                    render={
                      <LinkHoverCard
                        href={crumb.href}
                        previewTitle={crumb.label}
                      />
                    }
                    className="flex min-h-7 items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11"
                  >
                    {crumb.label}
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage className="break-words">
                    {crumb.label}
                  </BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      <header
        data-page-illustrated={illustration && !aside ? "" : undefined}
        data-page-header=""
        className={cn(
          aside
            ? "mt-6 grid gap-6 border-b border-border py-6 sm:py-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12"
            : illustration
              ? "mt-3 grid min-w-0 items-center gap-1 border-b border-border py-4 sm:mt-6 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,0.55fr)] sm:gap-10 sm:py-8 lg:py-10"
              : "mt-4 border-b border-border py-6 sm:mt-6 sm:py-8",
          backgroundGrid && "relative isolate",
        )}
      >
        {backgroundGrid && (
          <div
            aria-hidden="true"
            data-page-title-grid=""
            className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 [--title-grid-line:color-mix(in_srgb,var(--foreground)_10%,transparent)] [background-image:linear-gradient(to_right,var(--title-grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--title-grid-line)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_65%_45%,black,transparent_72%)]"
          />
        )}
        <div data-page-title-copy="" className="min-w-0">
          <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[.15em] text-muted-foreground uppercase">
            {backgroundGrid && (
              <span
                aria-hidden
                className="size-1.5 shrink-0 rounded-full bg-info"
              />
            )}
            {eyebrow}
          </p>
          <SectionHeading
            as="h1"
            permalink={false}
            id={anchors.overview}
            className={cn(
              "max-w-3xl leading-tight font-semibold tracking-tight text-balance [overflow-wrap:anywhere]",
              variant === "standard"
                ? "text-[clamp(2rem,7vw,2.75rem)] sm:text-[clamp(2.75rem,4.3vw,3.75rem)]"
                : "text-3xl sm:text-4xl",
            )}
          >
            {title}
          </SectionHeading>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>
        {aside}
        {illustration && (
          <div className="page-header-art mx-auto w-full max-w-24 sm:max-w-72 lg:max-w-80">
            <PageIllustration kind={illustration} />
          </div>
        )}
      </header>
      {children && (
        <div className="grid min-w-0 gap-3 pt-2 sm:gap-8 sm:pt-6">
          {!!sections?.length && <PageOutline items={sections} inline />}
          <div
            className={cn(
              "grid min-w-0 grid-cols-[minmax(0,1fr)]",
              pageSectionGap,
              "has-[>dl[data-page-facts]]:gap-y-9 sm:has-[>dl[data-page-facts]]:gap-y-12",
            )}
          >
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
