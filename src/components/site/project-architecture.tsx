import { ArrowDown, ArrowRight } from "lucide-react";
import { Frame, FramePanel } from "@/components/ui/frame";
import type { ProjectArchitectureStep } from "@/data/registry/types";

export function ProjectArchitecture({
  steps,
}: {
  steps: readonly ProjectArchitectureStep[];
}) {
  return (
    <ol
      aria-label="System architecture flow"
      className="project-flow grid gap-5 lg:grid-cols-4"
    >
      {steps.map((step, index) => (
        <li key={step.label} className="relative flex min-w-0 flex-col">
          <Frame className="flex-1 border border-border p-1">
            <FramePanel className="site-link-tile h-full p-4">
              <span className="font-mono text-xs tabular-nums text-info-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-sm font-semibold">{step.label}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </FramePanel>
          </Frame>
          {index < steps.length - 1 && (
            <>
              <ArrowDown
                aria-hidden
                className="project-flow-arrow absolute -bottom-4 left-1/2 size-3.5 -translate-x-1/2 text-info-foreground lg:hidden"
              />
              <ArrowRight
                aria-hidden
                className="absolute -right-[18px] top-1/2 z-10 hidden size-4 -translate-y-1/2 rounded-full bg-background p-0.5 text-info-foreground lg:block ltr:rotate-0 rtl:rotate-180"
              />
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
