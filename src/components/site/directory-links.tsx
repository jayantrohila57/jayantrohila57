"use client";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  GitFork,
  GitPullRequest,
  Globe,
  HeartHandshake,
  NotebookPen,
  Search,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { LinkBrandMark } from "@/components/site/brand-mark";
import { readFragment } from "@/components/site/fragment-navigation";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { anchors, directoryGroupAnchor } from "@/data/registry/anchors";
import { linkCategories } from "@/data/registry/link-categories";

const icons = {
  professional: BriefcaseBusiness,
  social: Globe,
  support: HeartHandshake,
  openSource: GitFork,
  writing: NotebookPen,
  activity: GitPullRequest,
};

import type { NavItem } from "@/data/registry/navigation";

export function DirectoryLinks({ links }: { links: readonly NavItem[] }) {
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/u).filter(Boolean);
  const groups = linkCategories.map((category) => ({
    ...category,
    links: links.filter((link) => {
      if (link.category !== category.id) return false;
      const searchable =
        `${link.label} ${link.description} ${link.href} ${category.title}`.toLowerCase();
      return words.every((word) => searchable.includes(word));
    }),
  }));
  const count = groups.reduce((total, group) => total + group.links.length, 0);

  useEffect(() => {
    function followCategory() {
      const id = readFragment();
      if (
        linkCategories.some(
          (category) =>
            category.id === id ||
            category.subcategories.some(
              ([key]) => directoryGroupAnchor(category.id, key) === id,
            ),
        )
      ) {
        setQuery("");
      }
    }
    window.addEventListener("portfolio:fragment", followCategory);
    return () =>
      window.removeEventListener("portfolio:fragment", followCategory);
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
      <aside className="min-w-0">
        <nav aria-label="Link categories" className="lg:sticky lg:top-24">
          <SectionHeading
            id={anchors.directoryIndex}
            className="mb-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase"
          >
            Browse by category
          </SectionHeading>
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {groups.map((group) => {
              const Icon = icons[group.icon];
              return (
                <li key={group.id}>
                  <a
                    className="flex min-h-9 items-center gap-2 rounded-lg border border-border px-2.5 text-sm font-medium outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11 lg:border-transparent"
                    href={`#${group.id}`}
                  >
                    <Icon
                      aria-hidden
                      className="size-4 text-muted-foreground"
                    />
                    <span>{group.title}</span>
                    <span className="ml-auto pl-2 font-mono text-[11px] text-muted-foreground">
                      {
                        links.filter((link) => link.category === group.id)
                          .length
                      }
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
      <div className="min-w-0">
        <div className="mb-8 border-b border-border pb-5">
          <label htmlFor="directory-search" className="sr-only">
            Search public links
          </label>
          <div className="relative">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              nativeInput
              id="directory-search"
              type="search"
              size="lg"
              className="h-12 items-center rounded-xl bg-background [&_input]:h-full [&_input]:pr-12 [&_input]:pl-9 [&_input]:text-sm pointer-coarse:[&_input]:text-base"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, topic, or platform…"
            />
            {query && (
              <Button
                aria-label="Clear search"
                className="absolute top-1/2 right-1.5 -translate-y-1/2"
                size="icon-lg"
                variant="ghost"
                onClick={() => {
                  setQuery("");
                  document.getElementById("directory-search")?.focus();
                }}
              >
                <X aria-hidden />
              </Button>
            )}
          </div>
          <p
            aria-live="polite"
            className="mt-3 font-mono text-xs text-muted-foreground"
          >
            {count} {count === 1 ? "link" : "links"}
            {words.length > 0 ? " found" : " in the directory"}
          </p>
        </div>
        {count === 0 && (
          <p className="rounded-xl border border-dashed border-border p-8 text-sm text-muted-foreground">
            No matching links. Try a platform like GitHub or a topic like AI.
          </p>
        )}
        <div className="space-y-10 sm:space-y-12">
          {groups
            .filter((group) => group.links.length > 0)
            .map((group) => {
              const Icon = icons[group.icon];
              return (
                <section
                  key={group.id}
                  className="scroll-mt-24"
                  aria-labelledby={group.id}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-foreground">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <SectionHeading
                        id={group.id}
                        className="text-xl font-semibold tracking-tight"
                      >
                        {group.title}
                      </SectionHeading>
                      <p className="text-sm text-muted-foreground">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {group.subcategories.map(([id, label]) => {
                      const subLinks = group.links.filter(
                        (link) => link.subcategory === id,
                      );
                      if (!subLinks.length) return null;
                      const fragment = directoryGroupAnchor(group.id, id);
                      return (
                        <section key={id} aria-labelledby={fragment}>
                          <SectionHeading
                            as="h3"
                            permalink={false}
                            id={fragment}
                            className="mb-1.5 text-sm font-semibold"
                          >
                            {label}
                          </SectionHeading>
                          <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                            {subLinks.map((link) => (
                              <li
                                key={link.href}
                                className="min-w-0 bg-background"
                              >
                                <LinkHoverCard
                                  href={link.href}
                                  previewTitle={link.label}
                                  description={link.description}
                                  className="group flex h-full min-h-17 items-center gap-3 px-3.5 py-2.5 outline-none transition-colors hover:bg-muted/65 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring motion-reduce:transition-none"
                                >
                                  <LinkBrandMark
                                    href={link.href}
                                    className="size-4.5"
                                  />
                                  <span className="min-w-0 flex-1">
                                    <span className="block break-words text-sm font-semibold">
                                      {link.label}
                                    </span>
                                    <span className="mt-0.5 block break-words text-xs leading-relaxed text-muted-foreground">
                                      {link.description}
                                    </span>
                                  </span>
                                  <ArrowUpRight
                                    aria-hidden
                                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                                  />
                                </LinkHoverCard>
                              </li>
                            ))}
                          </ul>
                        </section>
                      );
                    })}
                  </div>
                </section>
              );
            })}
        </div>
      </div>
    </div>
  );
}
