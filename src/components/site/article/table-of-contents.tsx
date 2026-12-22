"use client";

import { AnchorProvider, TOCItem, type TOCItemType } from "fumadocs-core/toc";
import { ChevronDown, ListTree } from "lucide-react";
import { trackPortfolioEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";

export function ArticleTOC({
  toc,
  mobile = false,
}: {
  toc: TOCItemType[];
  mobile?: boolean;
}) {
  if (!toc.length) return null;
  const list = (
    <AnchorProvider toc={toc} single>
      <nav
        aria-label="On this page"
        data-analytics-context="toc"
        className="min-w-0"
      >
        <ul className="border-s border-border">
          {toc.map((item) => (
            <li key={item.url}>
              <TOCItem
                href={item.url}
                autoScroll={false}
                className={cn(
                  "-ms-px block border-s-2 border-transparent py-1.5 pe-2 ps-3 text-sm leading-snug text-muted-foreground [overflow-wrap:anywhere] outline-none pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[active=true]:border-foreground data-[active=true]:font-medium data-[active=true]:text-foreground",
                  item.depth > 2 && "ps-6",
                  item.depth > 3 && "ps-9",
                )}
              >
                {item.title}
              </TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
  return mobile ? (
    <details
      id="article-toc"
      className="group rounded-lg border border-border lg:hidden"
      onToggle={(event) =>
        trackPortfolioEvent({
          name: "section_toggle",
          id: "article-toc",
          action: event.currentTarget.open ? "expand" : "collapse",
          context: "toc",
        })
      }
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 p-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
        <ListTree aria-hidden="true" className="size-4" />
        On this page
        <ChevronDown
          aria-hidden="true"
          className="ms-auto size-4 group-open:rotate-180"
        />
      </summary>
      <div className="px-3 pb-3">{list}</div>
    </details>
  ) : (
    <div className="hidden lg:block">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
        <ListTree aria-hidden="true" className="size-4 text-muted-foreground" />{" "}
        On this page
      </p>
      {list}
    </div>
  );
}
