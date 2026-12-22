"use client";

import { ChevronDown } from "lucide-react";
import { type ReactNode, useEffect, useId, useState } from "react";
import { readFragment } from "@/components/site/fragment-navigation";

export function StackNodeDisclosure({
  anchor,
  title,
  children,
}: {
  anchor: string;
  title: string;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();
  useEffect(() => {
    function reveal() {
      if (readFragment() === anchor) setExpanded(true);
    }
    reveal();
    window.addEventListener("portfolio:fragment", reveal);
    return () => window.removeEventListener("portfolio:fragment", reveal);
  }, [anchor]);
  return (
    <div data-stack-expanded={expanded ? "true" : "false"} className="contents">
      <button
        type="button"
        aria-label={`${expanded ? "Collapse" : "Expand"} ${title}`}
        aria-expanded={expanded}
        aria-controls={contentId}
        className="stack-mobile-toggle absolute right-1 top-1 flex size-11 items-center justify-center rounded-md text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
        onClick={() => setExpanded((value) => !value)}
      >
        <ChevronDown
          aria-hidden
          className="size-4 transition-transform duration-500 motion-reduce:transition-none"
        />
      </button>
      <div id={contentId} className="contents">
        {children}
      </div>
    </div>
  );
}
