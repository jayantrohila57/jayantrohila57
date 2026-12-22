"use client";

import { ChevronDown } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { readFragment } from "@/components/site/fragment-navigation";
import { AccordionPrimitive } from "@/components/ui/accordion";

export function FooterAccordion({
  zoneIds,
  children,
}: {
  zoneIds: string[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(zoneIds);
  useEffect(() => {
    function revealTarget() {
      const target = document.getElementById(readFragment());
      const zone =
        target?.closest<HTMLElement>("[data-footer-zone]")?.dataset.footerZone;
      if (zone)
        setOpen((current) =>
          current.includes(zone) ? current : [...current, zone],
        );
    }
    window.addEventListener("portfolio:fragment", revealTarget);
    return () => window.removeEventListener("portfolio:fragment", revealTarget);
  }, []);
  return (
    <AccordionPrimitive.Root
      multiple
      value={open}
      onValueChange={setOpen}
      className="space-y-2"
    >
      {children}
    </AccordionPrimitive.Root>
  );
}

export function FooterZoneHeading({
  id,
  children,
}: {
  id: string;
  children: string;
}) {
  return (
    <div
      id={id}
      data-section-anchor=""
      className="flex scroll-mt-24 items-center gap-1"
    >
      <AccordionPrimitive.Header
        render={(props) => <h2 {...props} />}
        className="min-w-0 flex-1 text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-3xl"
      >
        <AccordionPrimitive.Trigger className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-md py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          <span>{children}</span>
          <span
            aria-hidden="true"
            data-footer-heading-rule=""
            className="h-px min-w-2 flex-1 bg-border"
          />
          <ChevronDown
            aria-hidden
            className="size-4 shrink-0 text-muted-foreground motion-safe:transition-transform group-data-panel-open:rotate-180"
          />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
    </div>
  );
}

export function FooterZonePanel({ children }: { children: ReactNode }) {
  return (
    <AccordionPrimitive.Panel keepMounted className="pt-2 pb-3">
      {children}
    </AccordionPrimitive.Panel>
  );
}
