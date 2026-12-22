"use client";

import {
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  LayoutDashboard,
  PanelsTopLeft,
  Server,
  Workflow,
} from "lucide-react";
import { useState } from "react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { ServiceIllustration } from "@/components/site/service-illustration";
import { TabsPrimitive } from "@/components/ui/tabs";
import { freelanceServices } from "@/data/registry/freelance";

const icons = {
  product: PanelsTopLeft,
  dashboard: LayoutDashboard,
  ai: Bot,
  backend: Server,
  reliability: Workflow,
};

type ProjectLink = { title: string; href: string; description: string };

function ServiceWorkflowLines({ active }: { active: string }) {
  const routes = freelanceServices.map((service, index) => {
    const y = ((index + 0.5) / freelanceServices.length) * 500;
    const target = 175;
    const bend =
      22 + Math.min(index, freelanceServices.length - 1 - index) * 12;
    const direction = Math.sign(target - y);
    const path = `M2 ${y}H${bend - 5}Q${bend} ${y} ${bend} ${y + direction * 5}V${target - direction * 5}Q${bend} ${target} ${bend + 5} ${target}H96`;
    return { id: service.id, y, path };
  });
  const selected = routes.find((route) => route.id === active);

  return (
    <svg
      aria-hidden="true"
      className="service-workflow-lines"
      viewBox="0 0 100 500"
      preserveAspectRatio="none"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {routes.map((route) => (
        <g key={route.id} className="service-workflow-idle">
          <path d={route.path} vectorEffect="non-scaling-stroke" />
          <circle
            cx="2"
            cy={route.y}
            r="1.65"
            vectorEffect="non-scaling-stroke"
            className="fill-background"
          />
        </g>
      ))}
      {selected && (
        <g data-service={selected.id} className="service-workflow-active">
          <path d={selected.path} vectorEffect="non-scaling-stroke" />
          <circle
            cx="2"
            cy={selected.y}
            r="2"
            vectorEffect="non-scaling-stroke"
            className="fill-background"
          />
          <path
            d={selected.path}
            pathLength="100"
            vectorEffect="non-scaling-stroke"
            className="service-workflow-pulse"
          />
          <path d="M93 171l4 4-4 4" vectorEffect="non-scaling-stroke" />
        </g>
      )}
    </svg>
  );
}

export function FreelanceServiceSelector({
  projects,
}: {
  projects: ProjectLink[];
}) {
  const [active, setActive] = useState<string>(freelanceServices[0].id);

  return (
    <TabsPrimitive.Root
      value={active}
      onValueChange={(value) => setActive(String(value))}
      orientation="vertical"
      className="service-selector"
      data-service-selector=""
    >
      <TabsPrimitive.List
        activateOnFocus
        aria-label="Services"
        className="service-selector-list"
      >
        {freelanceServices.map((service, index) => {
          const Icon = icons[service.icon];
          return (
            <TabsPrimitive.Tab
              key={service.id}
              value={service.id}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(service.id);
              }}
              data-service={service.id}
              className="service-selector-tab group"
            >
              <span className="service-tab-icon grid size-10 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground">
                <Icon aria-hidden className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="service-tab-number block font-mono text-[10px] tracking-widest text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="service-tab-label mt-1 block text-base font-semibold leading-snug">
                  {service.title}
                </span>
              </span>
              <ChevronRight
                aria-hidden
                className="size-4 shrink-0 text-muted-foreground transition-colors duration-500 group-data-active:text-foreground"
              />
            </TabsPrimitive.Tab>
          );
        })}
      </TabsPrimitive.List>
      <div className="service-workflow-track" aria-hidden="true">
        <ServiceWorkflowLines active={active} />
      </div>
      <div className="service-preview">
        {freelanceServices.map((service) => {
          const example = projects.find((project) =>
            project.href.endsWith(`/${service.project}`),
          );
          return (
            <TabsPrimitive.Panel
              key={service.id}
              value={service.id}
              keepMounted
              inert={active !== service.id}
              render={(props) => (
                <div
                  {...props}
                  hidden={undefined}
                  aria-hidden={active !== service.id || undefined}
                  data-inactive={active !== service.id ? "" : undefined}
                />
              )}
              data-service={service.id}
              className="service-preview-panel"
            >
              <div className="service-preview-art">
                <ServiceIllustration kind={service.id} />
              </div>
              <div className="service-preview-copy">
                <div>
                  <h3 className="text-base font-semibold tracking-tight sm:text-2xl lg:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:mt-3">
                    {service.description}
                  </p>
                </div>
                <div className="min-w-0">
                  <ul className="grid gap-1.5 sm:gap-2.5">
                    {service.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2 text-xs leading-relaxed sm:text-sm"
                      >
                        <Check
                          aria-hidden
                          className="service-check mt-0.5 size-4 shrink-0"
                        />
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                  {example && (
                    <LinkHoverCard
                      href={example.href}
                      previewTitle={example.title}
                      description={example.description}
                      className="group/link mt-2 inline-flex sm:mt-5 min-h-11 w-fit items-center gap-2 rounded-md text-sm font-semibold outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      See {example.title}
                      <ArrowRight
                        aria-hidden
                        className="size-4 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/link:translate-x-1"
                      />
                    </LinkHoverCard>
                  )}
                </div>
              </div>
            </TabsPrimitive.Panel>
          );
        })}
      </div>
    </TabsPrimitive.Root>
  );
}
