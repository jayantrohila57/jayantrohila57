"use client";

import { ChevronDown } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { readFragment } from "@/components/site/fragment-navigation";
import {
  pageSectionGap,
  pageSectionTitle,
} from "@/components/site/page-section-styles";
import { SectionPermalink } from "@/components/site/section-permalink";
import { AccordionPrimitive } from "@/components/ui/accordion";
import { trackPortfolioEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";

export function SectionAccordion({
  sectionIds,
  children,
  className,
  variant = "page",
}: {
  sectionIds: string[];
  children: ReactNode;
  className?: string;
  variant?: "page" | "footer";
}) {
  const [open, setOpen] = useState(sectionIds);

  // Switch between a compact phone sitemap and a fully expanded desktop sitemap.
  useEffect(() => {
    if (variant !== "footer") return;
    const viewport = window.matchMedia("(max-width: 639px)");
    function synchronize() {
      if (!viewport.matches) {
        setOpen(sectionIds);
        return;
      }
      const target = document.getElementById(readFragment());
      setOpen(
        sectionIds.filter((id) => {
          const root = document.getElementById(id);
          return (
            target &&
            root?.closest("[data-section-disclosure]")?.contains(target)
          );
        }),
      );
    }
    synchronize();
    viewport.addEventListener("change", synchronize);
    return () => viewport.removeEventListener("change", synchronize);
  }, [sectionIds, variant]);

  useEffect(() => {
    function revealTarget() {
      const target = document.getElementById(readFragment());
      const reveal: string[] = [];
      let section = target?.closest<HTMLElement>("[data-section-disclosure]");
      while (section) {
        const id = section.dataset.sectionDisclosure;
        if (id && sectionIds.includes(id)) reveal.push(id);
        section = section.parentElement?.closest<HTMLElement>(
          "[data-section-disclosure]",
        );
      }
      if (reveal.length)
        setOpen((current) =>
          reveal.every((id) => current.includes(id))
            ? current
            : [...new Set([...current, ...reveal])],
        );
    }
    window.addEventListener("portfolio:fragment", revealTarget);
    return () => window.removeEventListener("portfolio:fragment", revealTarget);
  }, [sectionIds]);

  return (
    <AccordionPrimitive.Root
      multiple
      value={open}
      onValueChange={(next) => {
        for (const id of sectionIds) {
          const wasOpen = open.includes(id);
          const isOpen = next.includes(id);
          if (wasOpen !== isOpen)
            trackPortfolioEvent({
              name: "section_toggle",
              id,
              action: isOpen ? "expand" : "collapse",
              context: variant === "footer" ? "footer" : "content",
            });
        }
        setOpen(next);
      }}
      className={cn(
        variant === "footer"
          ? "space-y-2"
          : cn("grid grid-cols-[minmax(0,1fr)]", pageSectionGap),
        className,
      )}
    >
      {children}
    </AccordionPrimitive.Root>
  );
}

export function CollapsibleSection({
  id,
  title,
  children,
  eyebrow,
  leading,
  variant = "page",
  className,
}: {
  id: string;
  title: string;
  children: ReactNode;
  eyebrow?: string;
  leading?: ReactNode;
  variant?: "page" | "footer";
  className?: string;
}) {
  const isFooter = variant === "footer";
  const labelId = `${id}-collapse-label`;

  return (
    <AccordionPrimitive.Item
      value={id}
      data-section-disclosure={id}
      className={className}
    >
      <div id={id} data-section-anchor="" className="scroll-mt-24">
        {eyebrow && (
          <p className="font-mono text-[11px] font-medium tracking-[.12em] text-muted-foreground uppercase">
            {eyebrow}
          </p>
        )}
        <AccordionPrimitive.Header
          render={(props) => <h2 {...props} />}
          aria-labelledby={labelId}
          className={cn(
            "group/heading relative grid min-h-11 grid-cols-[minmax(0,max-content)_auto_minmax(.5rem,1fr)_auto] items-center gap-2 sm:gap-3",
            pageSectionTitle,
          )}
        >
          <AccordionPrimitive.Trigger
            aria-labelledby={labelId}
            className="peer absolute inset-0 cursor-pointer rounded-md outline-none motion-safe:transition-colors motion-safe:duration-500 hover:bg-muted/25 active:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
          <span
            id={labelId}
            className="pointer-events-none col-start-1 row-start-1 flex min-w-0 items-center gap-2.5"
          >
            {leading}
            <span className="min-w-0">{title}</span>
          </span>
          {!isFooter && (
            <div className="z-10 col-start-2 row-start-1 flex items-center">
              <SectionPermalink id={id} label={title} />
            </div>
          )}
          <span
            aria-hidden="true"
            data-footer-heading-rule={isFooter ? "" : undefined}
            className="pointer-events-none col-start-3 row-start-1 h-px bg-border"
          />
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none col-start-4 row-start-1 size-4 text-muted-foreground peer-data-panel-open:rotate-180 motion-safe:transition-transform motion-safe:duration-500 peer-hover:text-foreground"
          />
        </AccordionPrimitive.Header>
      </div>
      <AccordionPrimitive.Panel
        keepMounted
        className={isFooter ? "pt-2 pb-3" : "pt-2 pb-1 sm:pt-5"}
      >
        {children}
      </AccordionPrimitive.Panel>
    </AccordionPrimitive.Item>
  );
}
