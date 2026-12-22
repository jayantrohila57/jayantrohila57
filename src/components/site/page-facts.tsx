import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type PageFact = {
  label: string;
  value: string | number;
  icon?: LucideIcon;
};

export function PageFacts({ items }: { items: readonly PageFact[] }) {
  if (!items.length) return null;
  return (
    <dl
      data-page-facts=""
      className={cn(
        "grid overflow-hidden rounded-lg border border-border bg-border gap-px",
        items.length > 1 && "grid-cols-2",
        items.length === 3 && "sm:grid-cols-3",
        items.length >= 4 && "sm:grid-cols-4",
      )}
    >
      {items.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className={cn(
            "flex min-w-0 items-center gap-2 bg-background p-2.5 sm:gap-3 sm:p-4",
            items.length === 3 && "last:col-span-2 last:sm:col-span-1",
          )}
        >
          {Icon && (
            <span className="site-tile-icon max-sm:size-8">
              <Icon aria-hidden className="size-4.5" />
            </span>
          )}
          <div className="min-w-0">
            <dt className="text-xs leading-relaxed text-muted-foreground">
              {label}
            </dt>
            <dd className="mt-1 text-lg font-semibold tracking-tight tabular-nums break-words sm:text-xl">
              {value}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
