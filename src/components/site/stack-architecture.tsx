import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { TechnologyMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { SectionHeading } from "@/components/site/section-heading";
import { StackNodeDisclosure } from "@/components/site/stack-node-disclosure";
import { TechnicalIllustration } from "@/components/site/technical-illustration";
import { Button } from "@/components/ui/button";
import { Frame, FramePanel } from "@/components/ui/frame";
import { toolGroupAnchor } from "@/data/registry/anchors";
import { skillsNav } from "@/data/registry/navigation";
import { pageRegistry } from "@/data/registry/pages";
import {
  getPublicToolGroups,
  stackArchitecture,
  type ToolGroupId,
} from "@/data/registry/profile-content";
import { cn } from "@/lib/utils";

type StackGroup = ReturnType<typeof getPublicToolGroups>[number];

function StackNode({
  group,
  compact = false,
}: {
  group: StackGroup;
  compact?: boolean;
}) {
  const { id, title, description, capabilities, tools, example } = group;
  return (
    <Frame
      role="article"
      data-stack-node={id}
      className="group/stack h-full min-w-0 border border-border outline-none transition-[border-color,box-shadow] duration-200 hover:border-foreground/75 hover:shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_18%,transparent)] focus-within:border-foreground/75 focus-within:shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_18%,transparent)] motion-reduce:transition-none"
    >
      <FramePanel className="flex min-w-0 flex-1 flex-col p-4 transition-colors group-hover/stack:border-foreground/35 group-focus-within/stack:border-foreground/35 sm:p-5 motion-reduce:transition-none">
        <StackNodeDisclosure anchor={toolGroupAnchor(id)} title={title}>
          <div
            className={cn(
              "stack-node-header grid min-w-0 items-center gap-3",
              compact
                ? "sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:grid-cols-1"
                : "sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]",
            )}
          >
            <div>
              <SectionHeading
                as="h3"
                id={toolGroupAnchor(id)}
                className="text-lg font-semibold tracking-tight"
              >
                {title}
              </SectionHeading>
              <p
                data-stack-detail=""
                className="mt-2 text-sm leading-relaxed text-muted-foreground"
              >
                {description}
              </p>
            </div>
            <div
              data-stack-detail=""
              className="stack-node-art flex min-w-0 items-center justify-center"
            >
              <TechnicalIllustration kind={id} />
            </div>
          </div>
          <div data-stack-compact-tools="" className="hidden">
            {tools.slice(0, 4).map(({ label }) => (
              <TechnologyMark
                key={label}
                technology={label}
                className="size-4"
              />
            ))}
            <span className="text-[11px] text-muted-foreground">
              {tools.length} technologies
            </span>
          </div>
          <ul
            data-stack-detail=""
            aria-label="Capabilities"
            className="mt-3 flex flex-col gap-1.5"
          >
            {capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-start gap-2 text-xs leading-relaxed"
              >
                <Check
                  aria-hidden
                  className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
                />
                {capability}
              </li>
            ))}
          </ul>
          <ul
            data-stack-detail=""
            aria-label={`${title} technologies`}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {tools.map(({ label, href }) => {
              const content = (
                <>
                  <TechnologyMark technology={label} className="size-3.5" />
                  {label}
                </>
              );
              const style =
                "inline-flex min-h-8 items-center gap-1.5 rounded-md border border-border px-2 text-xs";
              return (
                <li key={label}>
                  {href ? (
                    <LinkHoverCard
                      href={href}
                      previewTitle={label}
                      className={cn(
                        style,
                        "outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11 motion-reduce:transition-none",
                      )}
                    >
                      {content}
                    </LinkHoverCard>
                  ) : (
                    <span className={cn(style, "text-muted-foreground")}>
                      {content}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          <div data-stack-detail="" className="mt-auto pt-3">
            <LinkHoverCard
              href={example.href}
              previewTitle={example.label}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-sm text-xs font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11"
            >
              {example.label}
              <ArrowUpRight
                aria-hidden
                className="size-3.5 text-muted-foreground motion-safe:transition-transform motion-safe:group-hover/stack:translate-x-0.5 motion-safe:group-hover/stack:-translate-y-0.5"
              />
            </LinkHoverCard>
          </div>
        </StackNodeDisclosure>
      </FramePanel>
    </Frame>
  );
}

function EdgeLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="z-10 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
      {children}
    </span>
  );
}

function MobileEdge({
  label,
  dashed = false,
}: {
  label: string;
  dashed?: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-muted-foreground lg:hidden">
      <span
        data-stack-mobile-flow=""
        className={cn(
          "relative h-3 w-px border-s border-foreground/30",
          dashed && "border-dashed",
        )}
        aria-hidden
      />
      <EdgeLabel>{label}</EdgeLabel>
      <span
        data-stack-mobile-flow=""
        className={cn(
          "relative h-3 w-px border-s border-foreground/30",
          dashed && "border-dashed",
        )}
        aria-hidden
      />
      <ArrowDown className="-mt-1 size-3.5" aria-hidden />
    </div>
  );
}

function Wire({ d, dashed = false }: { d: string; dashed?: boolean }) {
  return (
    <>
      <path
        d={d}
        data-stack-wire=""
        strokeDasharray={dashed ? "4 5" : undefined}
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={d}
        data-stack-flow=""
        strokeDasharray="6 30"
        vectorEffect="non-scaling-stroke"
      />
    </>
  );
}

function ArchitectureEdge({
  type,
}: {
  type: "api" | "integrations" | "operations";
}) {
  // Paths align to the centers of the corresponding columns. No JS measurement or
  // scroll-driven reflow; mobile renders labelled branches with native layout.
  return (
    <div
      data-stack-edge={type}
      className="relative hidden h-28 text-muted-foreground motion-safe:transition-colors lg:block"
      aria-hidden="true"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 112"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        {type === "api" && (
          <>
            <Wire d="M785 0V44H500V112" />
            <path d="m495 105 5 7 5-7" vectorEffect="non-scaling-stroke" />
          </>
        )}
        {type === "integrations" && (
          <>
            <Wire d="M500 0V36" />
            <Wire d="M500 36H220V112" />
            <Wire d="M500 36H780V112" />
            <path
              d="m215 105 5 7 5-7m550 0 5 7 5-7"
              vectorEffect="non-scaling-stroke"
            />
            <Wire d="M500 36V112" dashed />
          </>
        )}
        {type === "operations" && (
          <>
            <Wire d="M500 0V40H152V112" dashed />
            <Wire d="M500 40V112" dashed />
            <Wire d="M500 40H848V112" dashed />
            <path
              d="m147 105 5 7 5-7m338 0 5 7 5-7m338 0 5 7 5-7"
              vectorEffect="non-scaling-stroke"
            />
          </>
        )}
      </svg>
      {type === "api" && (
        <div className="absolute top-8 left-[64.25%] -translate-x-1/2">
          <EdgeLabel>{stackArchitecture.api.connection}</EdgeLabel>
        </div>
      )}
      {type === "integrations" && (
        <>
          <div className="absolute top-14 left-[22%] -translate-x-1/2">
            <EdgeLabel>
              {stackArchitecture.integrations.connections[0]}
            </EdgeLabel>
          </div>
          <div className="absolute top-14 left-[78%] -translate-x-1/2">
            <EdgeLabel>
              {stackArchitecture.integrations.connections[1]}
            </EdgeLabel>
          </div>
        </>
      )}
      {type === "operations" && (
        <div className="absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <EdgeLabel>{stackArchitecture.operations.connection}</EdgeLabel>
        </div>
      )}
    </div>
  );
}

export function StackArchitecture() {
  const groups = getPublicToolGroups();
  const nodes = new Map(groups.map((group) => [group.id, group]));
  const node = (id: ToolGroupId, compact = false) => {
    const group = nodes.get(id);
    return group ? (
      <StackNode key={id} group={group} compact={compact} />
    ) : null;
  };
  return (
    <div className="min-w-0">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {pageRegistry.home.toolsDescription}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="w-6 border-t border-muted-foreground"
            />{" "}
            Runtime flow
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="w-6 border-t border-dashed border-muted-foreground"
            />{" "}
            Supporting systems
          </span>
        </div>
      </div>
      <section
        aria-label="Conceptual product architecture"
        data-stack-architecture=""
        className="relative isolate rounded-xl px-2 py-4 sm:px-3 lg:p-4"
      >
        <div
          aria-hidden="true"
          data-stack-canvas=""
          className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 [--stack-dot:color-mix(in_srgb,var(--foreground)_16%,transparent)] [background-image:radial-gradient(circle,var(--stack-dot)_0.8px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,transparent,black_64px,black_calc(100%_-_64px),transparent),linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] [mask-composite:intersect]"
        />
        <p className="sr-only">
          Design system supports the frontend. The frontend calls backend APIs,
          which query data and invoke AI models. Delivery, testing, and
          observability support the entire system.
        </p>
        <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {stackArchitecture.experience.label}
        </p>
        <div className="grid min-w-0 items-stretch lg:grid-cols-[minmax(0,1fr)_14%_minmax(0,1fr)]">
          {node(stackArchitecture.experience.from)}
          <div
            data-stack-edge="experience"
            className="relative hidden items-center justify-center text-muted-foreground motion-safe:transition-colors lg:flex"
            aria-hidden="true"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 100 12"
              preserveAspectRatio="none"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              className="absolute inset-x-0 top-1/2 h-3 w-full -translate-y-1/2 overflow-visible"
            >
              <Wire d="M0 6H100" />
            </svg>
            <ArrowRight className="absolute right-0 top-1/2 size-3.5 -translate-y-1/2" />
            <span className="absolute bottom-1/2 mb-2 text-center font-mono text-[10px] text-muted-foreground">
              {stackArchitecture.experience.connection}
            </span>
          </div>
          <MobileEdge label={stackArchitecture.experience.connection} />
          {node(stackArchitecture.experience.to)}
        </div>

        <ArchitectureEdge type="api" />
        <MobileEdge label={stackArchitecture.api.connection} />
        <div className="mx-auto w-full max-w-2xl">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground lg:sr-only">
            {stackArchitecture.api.label}
          </p>
          {node(stackArchitecture.api.node)}
        </div>

        <ArchitectureEdge type="integrations" />
        <MobileEdge label={stackArchitecture.integrations.label} />
        <div className="relative grid min-w-0 gap-3 ps-3 border-s border-border lg:grid-cols-2 lg:gap-x-[12%] lg:border-s-0 lg:ps-0">
          <div
            data-stack-rail=""
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px border-s border-dashed border-muted-foreground/65 lg:block"
            aria-hidden="true"
          />
          <div
            data-stack-rail=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -start-px w-px lg:hidden"
          />
          {stackArchitecture.integrations.nodes.map((id, index) => (
            <div key={id} className="relative min-w-0 lg:contents">
              <span
                aria-hidden
                data-stack-branch-flow=""
                className="absolute -start-3 top-6 w-3 border-t border-border lg:hidden"
              />
              <p className="mb-2 font-mono text-[10px] text-muted-foreground lg:hidden">
                {stackArchitecture.integrations.connections[index]}
              </p>
              {node(id)}
            </div>
          ))}
        </div>

        <ArchitectureEdge type="operations" />
        <MobileEdge label={stackArchitecture.operations.connection} dashed />
        <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground lg:sr-only">
          {stackArchitecture.operations.label}
        </p>
        <div className="relative grid min-w-0 gap-3 border-s border-dashed border-muted-foreground/45 ps-3 lg:grid-cols-3 lg:gap-x-[4.5%] lg:border-s-0 lg:ps-0">
          <div
            data-stack-rail=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -start-px w-px lg:hidden"
          />
          {stackArchitecture.operations.nodes.map((id) => (
            <div key={id} className="relative grid min-w-0">
              <span
                aria-hidden
                data-stack-branch-flow=""
                className="absolute -start-3 top-6 w-3 border-t border-dashed border-muted-foreground/45 lg:hidden"
              />
              {node(id, true)}
            </div>
          ))}
        </div>
      </section>
      <div className="mt-6 flex justify-center">
        <Button
          size="xl"
          variant="outline"
          render={
            <LinkHoverCard
              href={skillsNav.href}
              previewTitle={pageRegistry.home.allSkillsLabel}
            />
          }
        >
          {pageRegistry.home.allSkillsLabel}
          <ArrowRight aria-hidden data-icon="inline-end" />
        </Button>
      </div>
    </div>
  );
}
