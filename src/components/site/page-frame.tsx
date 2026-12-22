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
  const backgroundGrid = variant === "standard" && !aside;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8">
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
        className={cn(
          aside
            ? "mt-6 grid gap-6 rounded-2xl border border-border bg-muted/45 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:p-10"
            : illustration
              ? "mt-6 grid min-w-0 grid-cols-[minmax(0,1fr)_4rem] items-center gap-2 border-b border-border pb-6 min-[420px]:grid-cols-[minmax(0,1fr)_5rem] sm:mt-8 sm:grid-cols-[minmax(0,1fr)_13rem] sm:gap-8 sm:pb-8"
              : "mt-6 border-b border-border pb-6 sm:mt-8 sm:pb-8",
          backgroundGrid && "relative isolate",
        )}
      >
        {backgroundGrid && (
          <div
            aria-hidden="true"
            data-page-title-grid=""
            className="pointer-events-none absolute inset-0 -z-10 [--title-grid-line:color-mix(in_srgb,var(--foreground)_12%,transparent)] [background-image:linear-gradient(to_right,var(--title-grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--title-grid-line)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_78%_48%,black,transparent_72%)]"
          />
        )}
        <div className="min-w-0">
          <p className="mb-2.5 font-mono text-[11px] font-medium tracking-[.15em] text-muted-foreground uppercase">
            {eyebrow}
          </p>
          <SectionHeading
            as="h1"
            permalink={false}
            id={anchors.overview}
            className={cn(
              "max-w-3xl leading-tight font-semibold tracking-tight text-balance [overflow-wrap:anywhere]",
              variant === "standard"
                ? "text-[clamp(1.875rem,10vw,2.25rem)] sm:text-[2.75rem]"
                : "text-3xl sm:text-4xl",
            )}
          >
            {title}
          </SectionHeading>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground">
            {description}
          </p>
        </div>
        {aside}
        {illustration && <PageIllustration kind={illustration} />}
      </header>
      {children && (
        <div
          className={cn(
            "grid min-w-0 gap-7 pt-7 sm:pt-10",
            sections?.length && "xl:grid-cols-[minmax(0,1fr)_11rem] xl:gap-10",
          )}
        >
          {!!sections?.length && <PageOutline items={sections} />}
          <div
            className={cn(
              "grid min-w-0 grid-cols-[minmax(0,1fr)]",
              sections?.length && "xl:col-start-1 xl:row-start-1",
              pageSectionGap,
            )}
          >
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
