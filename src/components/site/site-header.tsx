"use client";

import { NavigationMenu } from "@base-ui/react/navigation-menu";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { SiteAvatar } from "@/components/site/site-avatar";
import { SiteCommand } from "@/components/site/site-command";
import { ThemePicker } from "@/components/site/site-preferences";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  contactNav,
  homeNav,
  type NavItem,
  resumeNav,
} from "@/data/registry/navigation";
import type { SearchEntry } from "@/data/registry/search-index";
import { siteConfig } from "@/data/registry/site";
import { cn } from "@/lib/utils";

const focus =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

type HeaderGroup = { item: NavItem; links: NavItem[] };

export function SiteHeader({
  groups,
  items,
}: {
  groups: HeaderGroup[];
  items: readonly SearchEntry[];
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto grid min-h-16 max-w-6xl grid-cols-[1fr_auto] items-center gap-2 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:px-8">
        <LinkHoverCard
          previewTitle={siteConfig.author.name}
          description={homeNav.description}
          aria-label="Jayant Rohila, home"
          className={cn(
            focus,
            "flex w-fit min-w-0 items-center gap-2.5 rounded-lg",
          )}
          href={homeNav.href}
        >
          <SiteAvatar />
          <span className="truncate text-sm font-semibold tracking-tight">
            {siteConfig.author.name}
          </span>
        </LinkHoverCard>

        <NavigationMenu.Root
          aria-label="Primary"
          className="hidden lg:block"
          delay={90}
          closeDelay={160}
        >
          <NavigationMenu.List className="flex items-center gap-1">
            {groups.map(({ item, links }) => (
              <NavigationMenu.Item key={item.href} value={item.href}>
                <NavigationMenu.Trigger
                  className={cn(
                    focus,
                    "group flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground data-popup-open:bg-muted data-popup-open:text-foreground",
                    isActive(item.href) && "bg-muted text-foreground",
                  )}
                >
                  {item.label}
                  <NavigationMenu.Icon>
                    <ChevronDown
                      aria-hidden
                      className="size-3.5 group-data-popup-open:rotate-180 motion-safe:transition-transform"
                    />
                  </NavigationMenu.Icon>
                </NavigationMenu.Trigger>
                <NavigationMenu.Content
                  className="max-h-[min(65vh,30rem)] w-[min(24rem,var(--available-width))] overflow-auto p-2"
                  data-lenis-prevent
                >
                  <LinkHoverCard
                    href={item.href}
                    previewTitle={item.label}
                    description={item.description}
                    render={
                      <NavigationMenu.Link
                        render={<Link href={item.href} />}
                        closeOnClick
                        active={pathname === item.href}
                      />
                    }
                    className={cn(
                      focus,
                      "mb-1 flex items-center justify-between gap-2 rounded-lg bg-muted/55 px-3 py-2.5 hover:bg-muted",
                    )}
                  >
                    <span>
                      <span className="block text-sm font-semibold">
                        {item.label} overview
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                    <ArrowRight aria-hidden className="size-4 shrink-0" />
                  </LinkHoverCard>
                  <ul>
                    {links.map((link) => (
                      <li key={link.href}>
                        <LinkHoverCard
                          href={link.href}
                          previewTitle={link.label}
                          description={link.description}
                          render={
                            <NavigationMenu.Link
                              render={<Link href={link.href} />}
                              closeOnClick
                              active={pathname === link.href}
                            />
                          }
                          className={cn(
                            focus,
                            "flex items-center justify-between gap-3 rounded-lg px-3 py-2 hover:bg-muted",
                          )}
                        >
                          <span className="min-w-0">
                            <span className="block text-sm font-medium">
                              {link.label}
                            </span>
                            <span className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                              {link.description}
                            </span>
                          </span>
                          <ArrowRight
                            aria-hidden
                            className="size-3.5 shrink-0 text-muted-foreground"
                          />
                        </LinkHoverCard>
                      </li>
                    ))}
                  </ul>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
          <NavigationMenu.Portal>
            <NavigationMenu.Positioner className="z-50" sideOffset={8}>
              <NavigationMenu.Popup className="rounded-xl border border-border bg-popover text-popover-foreground shadow-lg">
                <NavigationMenu.Viewport />
              </NavigationMenu.Popup>
            </NavigationMenu.Positioner>
          </NavigationMenu.Portal>
        </NavigationMenu.Root>

        <div className="flex items-center justify-end gap-1">
          <SiteCommand items={items} />
          <ThemePicker />
          <div className="ml-1 hidden items-center gap-1 lg:flex">
            <Button
              render={
                <LinkHoverCard
                  href={resumeNav.href}
                  previewTitle={resumeNav.label}
                  description={resumeNav.description}
                />
              }
              variant="ghost"
              size="lg"
            >
              <ArrowDownToLine aria-hidden data-icon="inline-start" />{" "}
              {resumeNav.label}
            </Button>
            <Button
              render={
                <LinkHoverCard
                  href={contactNav.href}
                  previewTitle={contactNav.label}
                  description={contactNav.description}
                />
              }
              size="lg"
            >
              {contactNav.label}{" "}
              <ArrowUpRight aria-hidden data-icon="inline-end" />
            </Button>
          </div>
          <div className="lg:hidden">
            <Drawer open={menuOpen} onOpenChange={setMenuOpen} position="right">
              <DrawerTrigger
                render={
                  <Button
                    size="icon-lg"
                    variant="outline"
                    aria-label="Open navigation"
                  />
                }
              >
                <Menu aria-hidden />
              </DrawerTrigger>
              <DrawerPopup
                showCloseButton={false}
                className="w-[min(24rem,calc(100vw-1rem))] max-w-full"
                data-lenis-prevent
              >
                <DrawerHeader className="flex-row items-start justify-between">
                  <div className="space-y-1">
                    <DrawerTitle>Explore the portfolio</DrawerTitle>
                    <DrawerDescription>
                      {siteConfig.author.name} · {siteConfig.author.role}
                    </DrawerDescription>
                  </div>
                  <DrawerClose render={<Button variant="ghost" size="lg" />}>
                    Close
                  </DrawerClose>
                </DrawerHeader>
                <DrawerPanel>
                  <nav aria-label="Mobile primary">
                    <ul className="space-y-1">
                      <li>
                        <MobileLink
                          item={homeNav}
                          pathname={pathname}
                          close={() => setMenuOpen(false)}
                        />
                      </li>
                      {groups.map(({ item, links }) => (
                        <li key={item.href}>
                          <details>
                            <summary
                              className={cn(
                                focus,
                                "flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-3 text-sm font-medium hover:bg-muted [&::-webkit-details-marker]:hidden",
                                isActive(item.href) && "bg-muted",
                              )}
                            >
                              {item.label}
                              <ChevronDown aria-hidden className="size-4" />
                            </summary>
                            <ul className="mb-2 ml-3 border-l border-border pl-2">
                              <li>
                                <MobileLink
                                  item={{
                                    ...item,
                                    label: `${item.label} overview`,
                                  }}
                                  pathname={pathname}
                                  close={() => setMenuOpen(false)}
                                />
                              </li>
                              {links.map((link) => (
                                <li key={link.href}>
                                  <MobileLink
                                    item={link}
                                    pathname={pathname}
                                    close={() => setMenuOpen(false)}
                                  />
                                </li>
                              ))}
                            </ul>
                          </details>
                        </li>
                      ))}
                      {[resumeNav, contactNav].map((item) => (
                        <li key={item.href}>
                          <MobileLink
                            item={item}
                            pathname={pathname}
                            close={() => setMenuOpen(false)}
                          />
                        </li>
                      ))}
                    </ul>
                  </nav>
                </DrawerPanel>
              </DrawerPopup>
            </Drawer>
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileLink({
  item,
  pathname,
  close,
}: {
  item: NavItem;
  pathname: string;
  close: () => void;
}) {
  return (
    <LinkHoverCard
      href={item.href}
      previewTitle={item.label}
      description={item.description}
      onClick={close}
      aria-current={pathname === item.href ? "page" : undefined}
      className={cn(
        focus,
        "flex min-h-11 items-center justify-between gap-2 rounded-lg px-3 text-sm hover:bg-muted",
        pathname === item.href ? "font-semibold" : "text-muted-foreground",
      )}
    >
      {item.label}
      <ArrowRight aria-hidden className="size-3.5 shrink-0" />
    </LinkHoverCard>
  );
}
