import type { ReactNode } from "react";
import {
  CollapsibleSection,
  SectionAccordion,
} from "@/components/site/section-accordion";
import { cn } from "@/lib/utils";

export function PageSection({
  id,
  title,
  children,
  aliases,
  className,
}: {
  id: string;
  title: string;
  children: ReactNode;
  aliases?: readonly string[];
  className?: string;
}) {
  return (
    <section aria-label={title} className={cn("min-w-0", className)}>
      {aliases?.map((alias) => (
        <span
          key={alias}
          id={alias}
          aria-hidden="true"
          className="block h-0 scroll-mt-24"
        />
      ))}
      <SectionAccordion sectionIds={[id]}>
        <CollapsibleSection id={id} title={title}>
          {children}
        </CollapsibleSection>
      </SectionAccordion>
    </section>
  );
}
