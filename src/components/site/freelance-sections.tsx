import {
  ArrowRight,
  Bot,
  Check,
  LayoutDashboard,
  PanelsTopLeft,
} from "lucide-react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { freelanceProcess, freelanceServices } from "@/data/registry/freelance";
import { publicProjectLinks } from "@/data/registry/profile-content";

const icons = { product: PanelsTopLeft, dashboard: LayoutDashboard, ai: Bot };

export function FreelanceServices() {
  const projects = publicProjectLinks(
    freelanceServices.map((item) => item.project),
  );
  return (
    <ul className="grid gap-px border-y border-border bg-border md:grid-cols-3">
      {freelanceServices.map((service, index) => {
        const Icon = icons[service.icon];
        const example = projects.find((project) =>
          project.href.endsWith(`/${service.project}`),
        );
        return (
          <li
            key={service.id}
            className="group flex min-w-0 flex-col bg-background p-4 sm:p-5 lg:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-lg border border-border text-foreground motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5">
                <Icon aria-hidden className="size-5" />
              </span>
              <span
                aria-hidden
                className="font-mono text-xs text-muted-foreground"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold tracking-tight">
              {service.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {service.description}
            </p>
            <ul className="mt-4 mb-2 grid gap-2">
              {service.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-start gap-2 text-xs leading-relaxed"
                >
                  <Check
                    aria-hidden
                    className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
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
                className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-md text-xs font-semibold outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
              >
                See {example.title}
                <ArrowRight
                  aria-hidden
                  className="size-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                />
              </LinkHoverCard>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function FreelanceProcess() {
  return (
    <ol className="grid gap-y-5 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-5">
      {freelanceProcess.map((step, index) => (
        <li key={step.title} className="group relative min-w-0">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border font-mono text-xs font-medium text-muted-foreground motion-safe:transition-colors group-hover:bg-foreground group-hover:text-background">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden className="h-px flex-1 bg-border" />
          </div>
          <h3 className="text-sm font-semibold">{step.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
