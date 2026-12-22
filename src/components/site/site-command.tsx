"use client";

import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FolderCode,
  Globe,
  Hash,
  HeartHandshake,
  LayoutGrid,
  Mail,
  MessageCircle,
  Phone,
  Search,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { BrandMark } from "@/components/site/brand-mark";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogPrimitive,
  CommandDialogTrigger,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from "@/components/ui/command";
import { Skeleton } from "@/components/ui/skeleton";
import { brandForHref } from "@/data/registry/brands";
import { searchSite, searchSummary } from "@/data/registry/search";
import type { SearchEntry } from "@/data/registry/search-index";
import { searchZones, zoneForSearchEntry } from "@/data/registry/search-zones";
import { trackPortfolioEvent } from "@/lib/analytics/events";

const icons = { pages: LayoutGrid, work: FolderCode, profiles: Globe };
type ResultGroup = (typeof searchZones)[number] & {
  items: SearchEntry[];
  position: number;
};

function ResultIcon({ entry }: { entry: SearchEntry }) {
  const brand = brandForHref(entry.href);
  const Icon =
    entry.kind === "file"
      ? ArrowDownToLine
      : entry.kind === "action"
        ? entry.href.startsWith("tel:")
          ? Phone
          : entry.href.startsWith("https://wa.me/")
            ? MessageCircle
            : Mail
        : entry.category === "support"
          ? HeartHandshake
          : entry.kind === "section"
            ? Hash
            : entry.href.startsWith("/writing")
              ? BookOpen
              : icons[zoneForSearchEntry(entry)];
  return (
    <span
      aria-hidden
      className="grid size-8 shrink-0 place-items-center rounded-lg border border-border bg-background text-muted-foreground"
    >
      {brand ? <BrandMark brand={brand} /> : <Icon className="size-4" />}
    </span>
  );
}

let searchIndexRequest: Promise<readonly SearchEntry[]> | undefined;
function loadSearchIndex() {
  searchIndexRequest ??= fetch("/api/search-index", {
    credentials: "omit",
    signal: AbortSignal.timeout(10000),
  })
    .then(async (response) => {
      if (!response.ok) throw new Error("Search index unavailable");
      return (await response.json()) as readonly SearchEntry[];
    })
    .catch((error) => {
      searchIndexRequest = undefined;
      throw error;
    });
  return searchIndexRequest;
}

export function SiteCommand() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<readonly SearchEntry[]>();
  const [loadError, setLoadError] = useState(false);
  const load = useCallback(() => {
    if (items) return;
    setLoadError(false);
    void loadSearchIndex().then(setItems, () => setLoadError(true));
  }, [items]);
  const results = useMemo(() => searchSite(items ?? [], query), [items, query]);
  const isBrowse = !query.trim();
  const groups = useMemo(() => {
    const drafts: ResultGroup[] = searchZones.map((zone) => ({
      ...zone,
      items: [],
      position: Number.POSITIVE_INFINITY,
    }));
    results.forEach((entry, position) => {
      const group = drafts.find(
        (candidate) => candidate.id === zoneForSearchEntry(entry),
      );
      if (!group) return;
      if (!group.items.length) group.position = position;
      group.items.push(entry);
    });
    return drafts
      .filter((draft) => draft.items.length > 0)
      .sort((a, b) => (isBrowse ? 0 : a.position - b.position));
  }, [results, isBrowse]);
  const visibleGroups = groups.map((group) => ({
    ...group,
    total: group.items.length,
    items: isBrowse ? group.items.slice(0, 3) : group.items,
  }));

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== "k" ||
        event.altKey ||
        event.shiftKey
      )
        return;
      event.preventDefault();
      setQuery("");
      setOpen((current) => !current);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (open) trackPortfolioEvent({ name: "search_open" });
  }, [open]);

  useEffect(() => {
    if (open && !items)
      void loadSearchIndex().then(setItems, () => setLoadError(true));
  }, [open, items]);

  function visit(item: SearchEntry) {
    trackPortfolioEvent({ name: "search_result_select", href: item.href });
    setOpen(false);
    if (
      item.kind === "external" ||
      item.kind === "file" ||
      item.kind === "action"
    ) {
      window.location.assign(item.href);
      return;
    }
    const target = new URL(item.href, window.location.href);
    if (
      target.hash &&
      target.pathname === location.pathname &&
      target.search === location.search
    ) {
      if (target.hash === location.hash)
        window.dispatchEvent(new Event("hashchange"));
      else location.hash = target.hash;
    } else router.push(item.href, { scroll: !target.hash });
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setQuery("");
      }}
    >
      <CommandDialogTrigger
        render={
          <Button
            size="icon-lg"
            variant="ghost"
            aria-label="Search site"
            aria-keyshortcuts="Meta+K Control+K"
            onPointerEnter={load}
            onFocus={load}
          />
        }
      >
        <Search aria-hidden />
      </CommandDialogTrigger>
      <CommandDialogPopup
        data-lenis-prevent
        className="max-h-[min(42rem,100%)] max-w-[44rem]"
      >
        <CommandDialogPrimitive.Title className="sr-only">
          Search Jayant’s portfolio
        </CommandDialogPrimitive.Title>
        <Command
          items={visibleGroups.flatMap((group) =>
            group.items.map((item) => item.href),
          )}
          filter={null}
          value={query}
          onValueChange={setQuery}
        >
          <CommandInput
            aria-label="Search the entire site"
            placeholder="Search the entire site…"
          />
          <CommandPanel className="mt-1">
            {!items ? (
              loadError ? (
                <div
                  role="status"
                  className="space-y-3 p-4 text-sm text-muted-foreground"
                >
                  <p>
                    Search is temporarily unavailable. Check your connection and
                    try again.
                  </p>
                  <Button variant="outline" onClick={load}>
                    Retry search
                  </Button>
                </div>
              ) : (
                <div role="status" aria-busy="true" className="space-y-3 p-4">
                  <span className="sr-only">Loading the site search index</span>
                  {["pages", "work", "profiles"].map((zone) => (
                    <Skeleton
                      key={zone}
                      className="h-10 w-full motion-reduce:animate-none"
                    />
                  ))}
                </div>
              )
            ) : (
              <CommandEmpty className="not-empty:p-6 text-sm">
                No matching pages or links.
              </CommandEmpty>
            )}
            <CommandList
              data-lenis-prevent
              className="max-h-[min(58dvh,32rem)] not-empty:scroll-py-9 not-empty:p-2"
            >
              {visibleGroups.map((group) => {
                const Icon = icons[group.id];
                return (
                  <CommandGroup
                    key={group.id}
                    className="mb-2 min-w-0 last:mb-0"
                  >
                    <CommandGroupLabel className="flex min-h-8 items-center gap-2 px-2.5 text-sm font-semibold tracking-tight text-foreground">
                      <Icon
                        aria-hidden
                        className="size-4 text-muted-foreground"
                      />
                      <span>{group.label}</span>
                      <span className="ml-auto font-mono text-[11px] tabular-nums text-muted-foreground">
                        {group.total}
                      </span>
                    </CommandGroupLabel>
                    <div
                      className="ms-2 ps-2 sm:ms-3 sm:ps-3"
                      data-command-tree=""
                    >
                      {group.items.map((item) => (
                        <CommandItem
                          key={item.href}
                          value={item.href}
                          className="relative min-h-11 cursor-pointer gap-2.5 px-2.5 before:pointer-events-none before:absolute before:inset-y-0 before:-start-3 before:w-px before:bg-border last:before:bottom-1/2 after:pointer-events-none after:absolute after:top-1/2 after:-start-3 after:h-px after:w-3 after:bg-border"
                          onClick={() => visit(item)}
                        >
                          <ResultIcon entry={item} />
                          <div className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold [overflow-wrap:anywhere] lg:truncate">
                              {item.label}
                            </span>
                            <span className="line-clamp-2 text-xs text-muted-foreground [overflow-wrap:anywhere] lg:truncate">
                              {searchSummary(item, query)}
                            </span>
                          </div>
                          {item.kind === "external" ? (
                            <ArrowUpRight
                              aria-hidden
                              className="shrink-0 text-muted-foreground"
                            />
                          ) : (
                            <ArrowRight
                              aria-hidden
                              className="shrink-0 text-muted-foreground"
                            />
                          )}
                        </CommandItem>
                      ))}
                    </div>
                  </CommandGroup>
                );
              })}
            </CommandList>
          </CommandPanel>
        </Command>
        <CommandFooter>
          <span aria-live="polite">
            {!items
              ? loadError
                ? "Search unavailable"
                : "Loading index…"
              : isBrowse
                ? `${results.length} indexed · Showing highlights`
                : `${results.length} ${results.length === 1 ? "result" : "results"}`}
          </span>
          <span className="hidden pointer-fine:sm:inline">
            ↑ ↓ Navigate · Enter to open
          </span>
          <span className="hidden pointer-fine:sm:inline">Esc to close</span>
          <CommandDialogPrimitive.Close
            render={
              <Button
                variant="ghost"
                size="sm"
                className="min-h-11 shrink-0 pointer-fine:sm:hidden"
              />
            }
          >
            Close
          </CommandDialogPrimitive.Close>
        </CommandFooter>
      </CommandDialogPopup>
    </CommandDialog>
  );
}
