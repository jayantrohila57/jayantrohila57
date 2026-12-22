"use client";

import { ArrowUpRight, ChevronDown, ListTree } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type OutlineItem = { id: string; title: string };

/** Native fragment links keep the outline useful even before hydration. */
export function PageOutline({
  items,
  inline = false,
}: {
  items: readonly OutlineItem[];
  inline?: boolean;
}) {
  const [active, setActive] = useState("");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let next = "";
      for (const { id } of items) {
        const heading = document.getElementById(id);
        if (
          heading?.getClientRects().length &&
          heading.getBoundingClientRect().top <= 140
        )
          next = id;
      }
      setActive(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    const main = document.querySelector("main");
    if (main) resize.observe(main);
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("portfolio:fragment", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("portfolio:fragment", schedule);
    };
  }, [items]);

  const links = (
    <ul
      className={cn(
        "flex flex-wrap gap-x-2 gap-y-1",
        !inline && "xl:flex-col xl:gap-0.5",
      )}
    >
      {items.map(({ id, title }, index) => (
        <li key={id} className="min-w-0">
          <a
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className="group flex min-h-9 min-w-0 items-center gap-2 rounded-md px-2 py-1.5 text-xs text-muted-foreground outline-none transition-colors duration-500 hover:bg-muted/55 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=location]:bg-muted aria-[current=location]:font-medium aria-[current=location]:text-info-foreground pointer-coarse:min-h-11 motion-reduce:transition-none"
          >
            <span aria-hidden className="font-mono text-[10px] tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 flex-1 break-words">{title}</span>
            <ArrowUpRight
              aria-hidden
              className="size-3 shrink-0 opacity-60 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <nav
      aria-label="On this page"
      className={cn(
        "min-w-0 border-b border-border pb-2",
        inline && "sm:flex sm:items-center sm:gap-4",
        !inline &&
          "xl:sticky xl:top-24 xl:col-start-2 xl:row-start-1 xl:self-start xl:max-h-[calc(100svh-7rem)] xl:overflow-y-auto xl:border-b-0 xl:border-s xl:ps-4 xl:pb-0",
      )}
    >
      <details className="group/mobile-outline sm:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-xs font-medium text-muted-foreground">
          <ListTree aria-hidden className="size-3.5" />
          On this page
          <span className="ms-auto font-mono text-[10px] tabular-nums">
            {String(items.length).padStart(2, "0")}
          </span>
          <ChevronDown
            aria-hidden
            className="size-3.5 group-open/mobile-outline:rotate-180 transition-transform duration-500 motion-reduce:transition-none"
          />
        </summary>
        {links}
      </details>
      <div
        className={cn(
          "hidden sm:flex sm:items-center sm:gap-3",
          !inline && "xl:flex-col xl:items-stretch",
        )}
      >
        <div className="flex shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
          <ListTree aria-hidden className="size-3.5" />
          <span>On this page</span>
        </div>
        {links}
      </div>
    </nav>
  );
}
