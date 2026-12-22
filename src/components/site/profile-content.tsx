import { ArrowRight } from "lucide-react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import {
  engineeringPractices,
  publicProjectLinks,
} from "@/data/registry/profile-content";

export function EngineeringPractices() {
  const projects = publicProjectLinks(
    engineeringPractices.map((item) => item.project),
  );

  return (
    <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
      {engineeringPractices.map((item, index) => {
        const example = projects.find(
          (project) => project.href === `/work/${item.project}`,
        );

        return (
          <li
            key={item.title}
            className="site-link-tile grid grid-cols-[auto_minmax(0,1fr)] gap-4 bg-background p-5 sm:p-6"
          >
            <span
              aria-hidden="true"
              className="site-tile-icon font-mono text-xs"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              {example && (
                <LinkHoverCard
                  href={example.href}
                  previewTitle={example.title}
                  description={example.description}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-sm text-xs font-medium hover:underline focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11"
                >
                  {example.title}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </LinkHoverCard>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export { StackArchitecture as PublicToolbox } from "@/components/site/stack-architecture";
