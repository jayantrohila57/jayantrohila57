import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
} from "lucide-react";
import { FreelanceServiceSelector } from "@/components/site/freelance-service-selector";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { ProcessIllustration } from "@/components/site/process-illustration";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Frame, FramePanel } from "@/components/ui/frame";
import { anchors } from "@/data/registry/anchors";
import {
  freelanceProcess,
  freelanceProcessIntro,
  freelanceServices,
} from "@/data/registry/freelance";
import { pageRegistry } from "@/data/registry/pages";
import { publicProjectLinks } from "@/data/registry/profile-content";
import { cn } from "@/lib/utils";

export function FreelanceServices() {
  const projects = publicProjectLinks(
    freelanceServices.map((item) => item.project),
  );
  return <FreelanceServiceSelector projects={projects} />;
}

export function FreelanceProcess() {
  return (
    <div data-freelance-process="">
      <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {freelanceProcessIntro}
      </p>
      <ol className="mobile-process-list md:hidden">
        {freelanceProcess.map((step, index) => (
          <li key={step.id} data-process-step={step.id} className="relative">
            <details name="mobile-process" className="group/process">
              <summary className="mobile-process-summary">
                <span className="mobile-process-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {step.phase}
                  </span>
                  <span className="mt-1 block text-sm font-semibold">
                    {step.title}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                    {step.outcome}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-500 group-open/process:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <div className="mobile-process-body">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
                <ProcessIllustration kind={step.id} />
                <ul className="grid gap-1.5">
                  {step.checkpoints.map((checkpoint) => (
                    <li
                      key={checkpoint}
                      className="flex items-start gap-2 text-xs"
                    >
                      <Check
                        aria-hidden
                        className="mt-0.5 size-3.5 shrink-0 text-info-foreground"
                      />
                      {checkpoint}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </li>
        ))}
      </ol>
      <Frame className="hidden border border-border p-1.5 md:flex">
        <ol className="grid min-w-0 gap-1.5 md:grid-cols-2 lg:grid-cols-12">
          {freelanceProcess.map((step, index) => {
            const wide = index === 0 || index === 3;
            return (
              <li
                key={step.id}
                className={cn(
                  "min-w-0",
                  wide ? "lg:col-span-7" : "lg:col-span-5",
                )}
                data-process-step={step.id}
              >
                <FramePanel className="group/process flex h-full min-w-0 flex-col p-4 transition-[background-color,box-shadow] duration-500 ease-in-out hover:bg-[color-mix(in_srgb,var(--background)_98.5%,var(--foreground))] hover:shadow-xs/8 sm:p-5 lg:p-6 motion-reduce:transition-none">
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-md border border-border font-mono text-xs process-accent-text">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {step.phase}
                    </span>
                    <span
                      aria-hidden
                      className="h-px flex-1 process-accent-rule"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold tracking-tight">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                    <ProcessIllustration kind={step.id} />
                    <ul
                      className={cn(
                        "grid gap-1.5",
                        wide && "lg:grid-cols-2 lg:gap-3",
                      )}
                    >
                      {step.checkpoints.map((checkpoint) => (
                        <li
                          key={checkpoint}
                          className="flex items-start gap-2 text-xs leading-relaxed"
                        >
                          <Check
                            aria-hidden
                            className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
                          />
                          {checkpoint}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-auto pt-5">
                    <div className="flex min-w-0 items-start gap-2 border-t border-border pt-3">
                      <ArrowUpRight
                        aria-hidden
                        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                          What you get
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {step.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                </FramePanel>
              </li>
            );
          })}
        </ol>
      </Frame>
    </div>
  );
}

export function WorkflowCallToAction() {
  const copy = pageRegistry.home.workflowCta;
  return (
    <section
      aria-labelledby={anchors.homeWorkflow}
      data-site-cta=""
      className="group/workflow relative isolate w-full overflow-hidden border-y border-border bg-muted/25 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:border-b before:border-border before:bg-muted/72 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-1.5 after:border-t after:border-border after:bg-muted/72"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [--workflow-dot:color-mix(in_srgb,var(--foreground)_12%,transparent)] [background-image:radial-gradient(circle,var(--workflow-dot)_0.75px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent),linear-gradient(to_right,transparent,black_20%,black_80%,transparent)] [mask-composite:intersect]"
      />
      <div className="mx-auto grid w-full max-w-6xl min-w-0 items-center gap-4 px-4 py-8 sm:gap-8 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12 lg:px-8 lg:py-24">
        <div className="min-w-0">
          <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span aria-hidden className="workflow-status-dot" />
            {copy.eyebrow}
          </p>
          <SectionHeading
            id={anchors.homeWorkflow}
            className="text-3xl font-semibold leading-[1.12] tracking-tight text-balance outline-none sm:text-4xl lg:text-5xl"
          >
            {copy.title}
          </SectionHeading>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {copy.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <Button
              size="xl"
              render={
                <LinkHoverCard
                  href={copy.primary.destination.href}
                  previewTitle={copy.primary.destination.label}
                  description={copy.primary.destination.description}
                />
              }
            >
              {copy.primary.label}
              <ArrowRight aria-hidden data-icon="inline-end" />
            </Button>
            <Button
              size="xl"
              variant="outline"
              render={<a href={copy.secondary.destination.href} />}
            >
              <Mail aria-hidden data-icon="inline-start" />
              {copy.secondary.label}
            </Button>
          </div>
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 170 106"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mx-auto h-auto w-full max-w-40 text-muted-foreground/80 sm:max-w-80 lg:max-w-none"
        >
          <rect
            x="6"
            y="12"
            width="51"
            height="33"
            rx="5"
            className="fill-background"
          />
          <path d="M14 22h32M14 29h24M14 35h18" />
          <circle cx="50" cy="19" r="1.5" className="workflow-input" />
          <rect
            x="6"
            y="61"
            width="51"
            height="33"
            rx="5"
            className="fill-background"
          />
          <path d="M14 71h20M14 78h32M14 84h25" />
          <circle cx="50" cy="68" r="1.5" className="workflow-input" />
          <path
            d="M57 28h23v25h29M57 78h23V53"
            strokeDasharray="3 4"
            className="workflow-rail"
          />
          <path
            d="M57 28h23v25h29"
            strokeDasharray="4 12"
            className="workflow-rail-pulse workflow-input-pulse"
          />
          <path
            d="M57 78h23V53h29"
            strokeDasharray="4 12"
            className="workflow-rail-pulse workflow-input-pulse workflow-input-pulse-delayed"
          />
          <circle
            cx="80"
            cy="53"
            r="3"
            className="fill-background workflow-rail"
          />
          <path d="m104 49 5 4-5 4" className="workflow-rail" />
          <rect
            x="112"
            y="32"
            width="52"
            height="42"
            rx="5"
            className="fill-background"
          />
          <path d="M120 42h36M120 49h24M120 63h14" />
          <circle
            cx="151"
            cy="62"
            r="6"
            className="fill-muted workflow-output"
          />
          <path d="m148 62 2 2 4-4" className="workflow-output" />
        </svg>
      </div>
    </section>
  );
}
