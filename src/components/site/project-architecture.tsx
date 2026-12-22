import { ArrowDown, ArrowRight } from "lucide-react";
import type { ProjectArchitectureStep } from "@/data/registry/types";

export function ProjectArchitecture({
  steps,
}: {
  steps: readonly ProjectArchitectureStep[];
}) {
  return (
    <ol
      aria-label="System architecture flow"
      className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
    >
      {steps.map((step, index) => (
        <li key={step.label} className="relative min-w-0">
          <div className="h-full rounded-lg border border-border bg-muted/20 p-3.5">
            <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-1.5 text-sm font-semibold">{step.label}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </div>
          {index < steps.length - 1 && (
            <>
              <ArrowDown
                aria-hidden
                className="mx-auto mt-2 size-3.5 text-muted-foreground sm:hidden"
              />
              <ArrowRight
                aria-hidden
                className="absolute -right-[11px] top-1/2 z-10 hidden size-4 -translate-y-1/2 rounded-full bg-background p-0.5 text-muted-foreground lg:block ltr:rotate-0 rtl:rotate-180"
              />
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
