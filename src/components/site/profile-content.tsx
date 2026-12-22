import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { brandForTechnology } from "@/data/registry/brands";
import {
  engineeringPractices,
  getPublicToolGroups,
  publicProjectLinks,
} from "@/data/registry/profile-content";

export function EngineeringPractices() {
  const projects = publicProjectLinks(
    engineeringPractices.map((item) => item.project),
  );

  return (
    <ul className="grid max-w-4xl gap-x-12 gap-y-6 sm:grid-cols-2">
      {engineeringPractices.map((item, index) => {
        const example = projects.find(
          (project) => project.href === `/work/${item.project}`,
        );

        return (
          <li
            key={item.title}
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-3"
          >
            <span
              aria-hidden="true"
              className="pt-0.5 font-mono text-xs text-muted-foreground"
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

export function PublicToolbox() {
  return (
    <div className="grid max-w-4xl gap-x-12 gap-y-5 sm:grid-cols-2">
      {getPublicToolGroups().map(({ title, tools }) => (
        <div key={title} className="min-w-0">
          <h3 className="mb-1.5 text-sm font-semibold">{title}</h3>
          <ul className="flex flex-wrap gap-1.5">
            {tools.map(({ label, href }) => {
              const brand = brandForTechnology(label);
              const content = (
                <>
                  {brand && <BrandMark brand={brand} className="size-3.5" />}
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
                      className={`${style} outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11`}
                    >
                      {content}
                    </LinkHoverCard>
                  ) : (
                    <span className={`${style} text-muted-foreground`}>
                      {content}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
