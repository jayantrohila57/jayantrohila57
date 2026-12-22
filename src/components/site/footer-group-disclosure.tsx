"use client";

import { ChevronDown } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { readFragment } from "@/components/site/fragment-navigation";

/** Desktop retains the full sitemap; on narrow screens each category is browsable. */
export function FooterGroupDisclosure({
  id,
  label,
  heading,
  count,
  children,
}: {
  id: string;
  label: string;
  heading: ReactNode;
  count: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function revealTarget() {
      const target = document.getElementById(readFragment());
      if (
        target &&
        document.getElementById(id)?.closest("section")?.contains(target)
      )
        setOpen(true);
    }
    revealTarget();
    window.addEventListener("portfolio:fragment", revealTarget);
    return () => window.removeEventListener("portfolio:fragment", revealTarget);
  }, [id]);
  return (
    <div data-footer-group-disclosure="" data-open={open}>
      <div className="footer-group-bar">
        {heading}
        <button
          type="button"
          aria-label={`${label}: ${count} links`}
          aria-expanded={open}
          aria-controls={`${id}-links`}
          className="flex min-h-11 min-w-16 items-center justify-end gap-2 rounded-md px-2 text-left text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring sm:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            {count}
          </span>
          <ChevronDown
            aria-hidden
            className={`size-4 text-muted-foreground motion-safe:transition-transform motion-safe:duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      <div id={`${id}-links`} className="footer-group-links">
        {children}
      </div>
    </div>
  );
}
