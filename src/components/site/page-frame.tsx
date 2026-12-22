import { Fragment, type ReactNode } from "react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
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
import { getBreadcrumbs } from "@/lib/breadcrumbs";

export function PageFrame({
  path,
  title,
  eyebrow,
  description,
  children,
  aside,
}: {
  path: string;
  title: string;
  eyebrow: string;
  description: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  const crumbs = getBreadcrumbs(path);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8">
      <Breadcrumb>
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
      <div
        className={
          aside
            ? "mt-6 grid gap-6 rounded-2xl border border-border bg-muted/45 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:p-10"
            : "mt-9 border-b border-border pb-8 sm:mt-12 sm:pb-10"
        }
      >
        <div>
          <p className="mb-2.5 font-mono text-[11px] font-medium tracking-[.15em] text-muted-foreground uppercase">
            {eyebrow}
          </p>
          <SectionHeading
            as="h1"
            permalink={false}
            id={anchors.overview}
            className="max-w-3xl text-4xl leading-tight font-semibold tracking-[-.045em] text-balance sm:text-5xl"
          >
            {title}
          </SectionHeading>
          <p className="mt-4 max-w-2xl text-base leading-7 text-pretty text-muted-foreground">
            {description}
          </p>
        </div>
        {aside}
      </div>
      {children && <div className="pt-7 sm:pt-10">{children}</div>}
    </div>
  );
}
