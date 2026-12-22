import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Timeline({
  children,
  dates = "compact",
}: {
  children: ReactNode;
  dates?: "compact" | "wide";
}) {
  return (
    <ol
      className={cn(
        "pb-1",
        dates === "wide"
          ? "[--timeline-date-width:13rem]"
          : "[--timeline-date-width:7.5rem]",
      )}
    >
      {children}
    </ol>
  );
}

export function TimelineItem({
  period,
  active = false,
  children,
}: {
  period: ReactNode;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <li className="group/timeline relative grid gap-x-8 gap-y-2 pb-10 sm:pb-12 ps-6 last:pb-0 sm:grid-cols-[var(--timeline-date-width)_minmax(0,1fr)] sm:ps-0">
      <span
        aria-hidden="true"
        className="absolute start-1.5 top-2.5 h-full border-s border-border group-last/timeline:hidden sm:start-[var(--timeline-date-width)]"
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute start-1.5 top-2.5 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/60 sm:start-[var(--timeline-date-width)] motion-safe:transition-[box-shadow,background-color] motion-safe:duration-500 group-hover/timeline:ring-4 group-hover/timeline:ring-info/10 group-focus-within/timeline:ring-4 group-focus-within/timeline:ring-info/10",
          active ? "border-info bg-info" : "bg-background",
        )}
      />
      <div className="min-w-0 text-xs leading-5 text-muted-foreground tabular-nums">
        {period}
      </div>
      <div className="min-w-0">{children}</div>
    </li>
  );
}
