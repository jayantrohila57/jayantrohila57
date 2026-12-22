import { ArrowUpRight } from "lucide-react";
import { LinkBrandMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";

export function IndexLinks({
  items,
  label,
}: {
  items: {
    title: string;
    href: string;
    description?: string;
    meta?: string;
    external?: boolean;
  }[];
  label: string;
}) {
  return (
    <ul aria-label={label} className="max-w-3xl divide-y divide-border">
      {items.map((item) => {
        const className =
          "group flex min-h-14 items-center justify-between gap-4 rounded-md px-2 py-3 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring sm:px-3 motion-reduce:transition-none";
        const content = (
          <>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <LinkBrandMark href={item.href} />
                {item.title}
              </span>
              {item.description && (
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </span>
              )}
              {item.meta && (
                <span className="mt-1 block font-mono text-[11px] text-muted-foreground">
                  {item.meta}
                </span>
              )}
            </span>
            <ArrowUpRight
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </>
        );
        return (
          <li key={item.href}>
            <LinkHoverCard
              className={className}
              href={item.href}
              previewTitle={item.title}
              description={item.description ?? item.meta}
            >
              {content}
            </LinkHoverCard>
          </li>
        );
      })}
    </ul>
  );
}
