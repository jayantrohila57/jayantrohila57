"use client";

import { List, ListFilter, Search, X } from "lucide-react";
import {
  Fragment,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { readFragment } from "@/components/site/fragment-navigation";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export type BrowseGroup = {
  id: string;
  title: string;
  items: { id: string; search: string; facet?: string; content: ReactNode }[];
};

export function CollectionBrowser({
  groups,
  label,
  placeholder,
  noun,
  densityControl = false,
  groupHeadings = true,
}: {
  groups: readonly BrowseGroup[];
  label: string;
  placeholder: string;
  noun: string;
  densityControl?: boolean;
  groupHeadings?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [facet, setFacet] = useState<string[]>([]);
  const facets = [
    ...new Set(
      groups.flatMap((group) =>
        group.items.flatMap((item) => (item.facet ? [item.facet] : [])),
      ),
    ),
  ].sort();
  const [density, setDensity] = useState<"preview" | "compact">("preview");
  const inputId = useId();
  const input = useRef<HTMLInputElement>(null);
  const words = query.trim().toLowerCase().split(/\s+/u).filter(Boolean);
  const filtered = groups.map((group) => ({
    ...group,
    items: group.items.filter(
      (item) =>
        (!facet.length || (item.facet && facet.includes(item.facet))) &&
        words.every((word) =>
          `${item.search} ${group.title}`.toLowerCase().includes(word),
        ),
    ),
  }));
  const total = groups.reduce((count, group) => count + group.items.length, 0);
  const visible = filtered.reduce(
    (count, group) => count + group.items.length,
    0,
  );

  // A deep link to a hidden category must restore that category before alignment.
  useEffect(() => {
    const reset = () => {
      const id = readFragment();
      if (
        groups.some(
          (group) =>
            group.id === id || group.items.some((item) => item.id === id),
        )
      ) {
        setQuery("");
        setFacet([]);
      }
    };
    window.addEventListener("portfolio:fragment", reset);
    return () => window.removeEventListener("portfolio:fragment", reset);
  }, [groups]);

  function clear() {
    setQuery("");
    setFacet([]);
    input.current?.focus();
  }

  return (
    <div data-density={density} className="group/browser min-w-0">
      <div className="collection-toolbar mb-8 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-muted/25 p-3 sm:p-4">
        <label htmlFor={inputId} className="sr-only">
          {label}
        </label>
        <InputGroup className="min-w-0 flex-[1_1_16rem]">
          <InputGroupAddon>
            <Search aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            ref={input}
            id={inputId}
            nativeInput
            size="lg"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            className="pointer-coarse:text-base"
          />
          <InputGroupAddon align="inline-end">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Clear search"
              disabled={!query && !facet.length}
              onClick={clear}
            >
              <X aria-hidden />
            </Button>
          </InputGroupAddon>
        </InputGroup>
        {densityControl && (
          <SegmentedControl role="group" aria-label="Project view" size="lg">
            <SegmentedControlItem
              data-pressed={density === "preview" ? "" : undefined}
              aria-pressed={density === "preview"}
              onClick={() => setDensity("preview")}
            >
              <List aria-hidden /> Preview
            </SegmentedControlItem>
            <SegmentedControlItem
              data-pressed={density === "compact" ? "" : undefined}
              aria-pressed={density === "compact"}
              onClick={() => setDensity("compact")}
            >
              <ListFilter aria-hidden /> Compact
            </SegmentedControlItem>
          </SegmentedControl>
        )}
        <output
          aria-live="polite"
          className="ms-auto shrink-0 text-right font-mono text-[11px] text-muted-foreground tabular-nums"
        >
          {visible} / {total} {noun}
        </output>
      </div>
      {facets.length > 1 && (
        <div className="collection-facets mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Topic
          </span>
          <ToggleGroup
            aria-label="Filter by topic"
            multiple={false}
            value={facet}
            onValueChange={setFacet}
            className="flex-wrap gap-1"
            size="sm"
          >
            {facets.map((name) => (
              <ToggleGroupItem
                key={name}
                value={name}
                className="min-h-11 capitalize sm:min-h-0"
              >
                {name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      )}
      {visible === 0 ? (
        <Empty className="border border-dashed border-border">
          <EmptyHeader>
            <EmptyTitle>No matching {noun}</EmptyTitle>
            <EmptyDescription>
              Try a different name, technology, or topic.
            </EmptyDescription>
          </EmptyHeader>
          <Button variant="outline" onClick={clear}>
            Clear search
          </Button>
        </Empty>
      ) : (
        <div className="flex flex-col gap-8">
          {filtered
            .filter((group) => group.items.length > 0)
            .map((group) => (
              <section key={group.id} aria-label={group.title}>
                {groupHeadings && (
                  <div className="mb-3 flex items-center gap-3">
                    <SectionHeading
                      as="h3"
                      id={group.id}
                      className="text-base font-semibold"
                    >
                      {group.title}
                    </SectionHeading>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                    <span aria-hidden className="h-px flex-1 bg-border" />
                  </div>
                )}
                <ul aria-label={group.title} className="divide-y divide-border">
                  {group.items.map((item) => (
                    <Fragment key={item.id}>{item.content}</Fragment>
                  ))}
                </ul>
              </section>
            ))}
        </div>
      )}
    </div>
  );
}
