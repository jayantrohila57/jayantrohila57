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
  className,
}: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section aria-label={title} className={cn("min-w-0", className)}>
      <SectionAccordion sectionIds={[id]}>
        <CollapsibleSection id={id} title={title}>
          {children}
        </CollapsibleSection>
      </SectionAccordion>
    </section>
  );
}
