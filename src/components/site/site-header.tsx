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
import { useRef, useState } from "react";
import { LinkBrandMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { SiteAvatar } from "@/components/site/site-avatar";
import { SiteCommand } from "@/components/site/site-command";
import { ThemePicker } from "@/components/site/site-preferences";
import { SiteProgress } from "@/components/site/site-progress";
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
import type { HeaderGroup } from "@/data/registry/navigation-registry";
import { siteConfig } from "@/data/registry/site";
import { trackPortfolioEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";

const focus =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function SiteHeader({ groups }: { groups: HeaderGroup[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const desktopMenu = useRef<string | null>(null);

  function changeMobileNavigation(next: boolean) {
    if (next !== menuOpen)
      trackPortfolioEvent({
        name: "navigation_toggle",
        target: "mobile_menu",
        action: next ? "open" : "close",
        context: "mobile_nav",
      });
    setMenuOpen(next);
  }

  function changeDesktopNavigation(next: string | null) {
    if (next === desktopMenu.current) return;
    if (desktopMenu.current)
      trackPortfolioEvent({
        name: "navigation_toggle",
        target: desktopMenu.current,
        action: "close",
        context: "desktop_nav",
      });
    if (next)
      trackPortfolioEvent({
        name: "navigation_toggle",
        target: next,
        action: "open",
        context: "desktop_nav",
      });
    desktopMenu.current = next;
  }
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      data-analytics-context="header"
      className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md"
    >
      <SiteProgress />
      <div className="mx-auto grid min-h-16 max-w-6xl grid-cols-[1fr_auto] items-center gap-2 px-4 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-4 lg:px-8">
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

        <NavigationMenu.Root<string>
          aria-label="Primary"
          data-analytics-context="desktop_nav"
          onValueChange={changeDesktopNavigation}
          className="hidden justify-self-center lg:block"
          delay={90}
          closeDelay={160}
        >
          <NavigationMenu.List className="flex items-center gap-1">
            {groups.map(({ item, columns }) => (
              <NavigationMenu.Item key={item.href} value={item.href}>
                <NavigationMenu.Trigger
                  className={cn(
                    focus,
                    "group flex min-h-9 items-center gap-1 rounded-lg px-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground data-popup-open:bg-muted data-popup-open:text-foreground",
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
                  data-analytics-context="desktop_nav"
                  className="max-h-[min(74vh,37rem)] w-[min(52rem,calc(100vw-2rem),var(--available-width))] overflow-auto p-3"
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
                      "mb-3 flex items-center justify-between gap-2 rounded-lg bg-muted/55 px-3 py-3 hover:bg-muted",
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
                  <div
                    data-header-grid=""
                    className={cn(
                      "grid min-w-0 gap-x-3 gap-y-4",
                      columns.length === 1
                        ? "grid-cols-1"
                        : columns.length === 2
                          ? "grid-cols-2"
                          : "grid-cols-3",
                    )}
                  >
                    {columns.map((column) => (
                      <div key={column.label} className="min-w-0">
                        <p className="mb-1 px-2 text-xs font-semibold text-muted-foreground">
                          {column.label}
                        </p>
                        <ul>
                          {column.links.map((link) => (
                            <li key={link.href}>
                              <HeaderMenuLink
                                item={link}
                                pathname={pathname}
                                compact={item.href === "/elsewhere"}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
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
          <SiteCommand />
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
            <Drawer
              open={menuOpen}
              onOpenChange={changeMobileNavigation}
              position="right"
            >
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
                data-analytics-context="mobile_nav"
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
                          close={() => changeMobileNavigation(false)}
                        />
                      </li>
                      {groups.map(({ item, links }) => (
                        <li key={item.href}>
                          <details
                            name="mobile-navigation-group"
                            className="group/mobile-nav"
                            onToggle={(event) =>
                              trackPortfolioEvent({
                                name: "navigation_toggle",
                                target: item.href,
                                action: event.currentTarget.open
                                  ? "open"
                                  : "close",
                                context: "mobile_nav",
                              })
                            }
                          >
                            <summary
                              className={cn(
                                focus,
                                "flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-3 text-sm font-medium hover:bg-muted [&::-webkit-details-marker]:hidden",
                                isActive(item.href) && "bg-muted",
                              )}
                            >
                              {item.label}
                              <ChevronDown
                                aria-hidden
                                className="size-4 motion-safe:transition-transform group-open/mobile-nav:rotate-180"
                              />
                            </summary>
                            <ul className="mb-2 ml-3 border-l border-border pl-2">
                              <li>
                                <MobileLink
                                  item={{
                                    ...item,
                                    label: `${item.label} overview`,
                                  }}
                                  pathname={pathname}
                                  close={() => changeMobileNavigation(false)}
                                />
                              </li>
                              {links.map((link) => (
                                <li key={link.href}>
                                  <MobileLink
                                    item={link}
                                    pathname={pathname}
                                    close={() => changeMobileNavigation(false)}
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
                            close={() => changeMobileNavigation(false)}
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

function HeaderMenuLink({
  item,
  pathname,
  compact = false,
}: {
  item: NavItem;
  pathname: string;
  compact?: boolean;
}) {
  const external = /^https:\/\//u.test(item.href);
  return (
    <LinkHoverCard
      href={item.href}
      previewTitle={item.label === "Browse all" ? item.description : item.label}
      aria-label={
        item.label === "Browse all"
          ? `Browse all: ${item.description}`
          : undefined
      }
      description={item.description}
      render={
        <NavigationMenu.Link
          render={
            <Link
              href={item.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
            />
          }
          closeOnClick
          active={pathname === item.href}
        />
      }
      className={cn(
        focus,
        "group flex gap-2.5 rounded-md px-2 hover:bg-muted",
        compact ? "min-h-9 items-center py-1.5" : "min-h-13 items-start py-2",
      )}
    >
      {external && <LinkBrandMark href={item.href} className="mt-0.5 size-4" />}
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium leading-snug">
          {item.label}
        </span>
        {!compact && (
          <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {item.description}
          </span>
        )}
      </span>
      {external ? (
        <ArrowUpRight
          aria-hidden
          className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
        />
      ) : (
        <ArrowRight
          aria-hidden
          className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
        />
      )}
    </LinkHoverCard>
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
