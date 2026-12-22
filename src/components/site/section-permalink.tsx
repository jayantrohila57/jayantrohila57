"use client";

import { Check, Copy, Hash } from "lucide-react";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { trackPortfolioEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";

export function SectionPermalink({
  id,
  label,
}: {
  id: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(reset.current), []);
  const action = label ? `Copy link to ${label}` : "Copy link to this section";

  async function copy(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
      return;
    const url = event.currentTarget.href;
    const context = event.currentTarget.closest("footer")
      ? "footer"
      : event.currentTarget.closest("[data-site-cta]")
        ? "cta"
        : "content";
    try {
      await navigator.clipboard.writeText(url);
      trackPortfolioEvent({ name: "anchor_copy", id, context });
      setCopied(true);
      clearTimeout(reset.current);
      reset.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      // The anchor still navigates normally if clipboard access is unavailable.
    }
  }

  return (
    <a
      href={`#${id}`}
      data-analytics-ignore-link=""
      aria-label={action}
      title={copied ? "Link copied" : action}
      className={cn(
        "group/hash relative inline-grid size-6 shrink-0 place-items-center self-center rounded-md text-muted-foreground opacity-0 outline-none group-hover/heading:opacity-100 group-focus-within/heading:opacity-100 hover:bg-muted hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:size-9 pointer-coarse:opacity-100",
        copied && "opacity-100",
      )}
      onClick={copy}
    >
      {copied ? (
        <Check aria-hidden className="size-3.5" />
      ) : (
        <>
          <Hash
            aria-hidden
            className="size-3.5 group-hover/hash:hidden group-focus-visible/hash:hidden"
          />
          <Copy
            aria-hidden
            className="hidden size-3.5 group-hover/hash:block group-focus-visible/hash:block"
          />
        </>
      )}
      <span className="sr-only" role="status">
        {copied ? "Link copied" : ""}
      </span>
    </a>
  );
}
