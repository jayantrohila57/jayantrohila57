"use client";

import Lenis from "lenis";
import { Monitor, Moon, Sun } from "lucide-react";
import { ThemeProvider, useTheme } from "next-themes";
import { type ReactNode, useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverClose,
  PopoverPopup,
  PopoverTrigger,
} from "@/components/ui/popover";
import { trackPortfolioEvent } from "@/lib/analytics/events";

export function SiteThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="jayant-theme"
    >
      {children}
    </ThemeProvider>
  );
}

export function SmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(pointer: fine)");
    let lenis: Lenis | undefined;
    function configure() {
      lenis?.destroy();
      lenis = undefined;
      if (!motion.matches && pointer.matches) {
        lenis = new Lenis({
          autoRaf: true,
          anchors: false,
          stopInertiaOnNavigate: true,
          prevent: (element) =>
            element.matches(
              "[role=dialog], [data-slot=drawer-popup], [data-slot=command-list]",
            ),
        });
      }
    }
    configure();
    motion.addEventListener("change", configure);
    pointer.addEventListener("change", configure);
    return () => {
      motion.removeEventListener("change", configure);
      pointer.removeEventListener("change", configure);
      lenis?.destroy();
    };
  }, []);
  return null;
}

const modes = [
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
  { id: "system", label: "System", Icon: Monitor },
] as const;

const noop = () => () => {};

export function ThemePicker({
  label = "Appearance",
  analyticsContext = "header",
}: {
  label?: string;
  analyticsContext?: "header" | "footer";
} = {}) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const activeMode = mounted ? theme : "system";
  const ActiveIcon =
    modes.find((mode) => mode.id === activeMode)?.Icon ?? Monitor;
  return (
    <Popover>
      <PopoverTrigger
        render={<Button variant="ghost" size="icon-lg" aria-label={label} />}
      >
        <ActiveIcon aria-hidden />
      </PopoverTrigger>
      <PopoverPopup
        align="end"
        sideOffset={8}
        aria-label="Appearance options"
        className="w-36"
      >
        {modes.map(({ id, label, Icon }) => (
          <PopoverClose
            className="flex min-h-9 w-full items-center gap-2 rounded-md px-2 text-left text-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11"
            key={id}
            aria-pressed={activeMode === id}
            onClick={() => {
              if (activeMode !== id)
                trackPortfolioEvent({
                  name: "theme_change",
                  mode: id,
                  context: analyticsContext,
                });
              setTheme(id);
            }}
          >
            <Icon aria-hidden className="size-4" />
            {label}
          </PopoverClose>
        ))}
      </PopoverPopup>
    </Popover>
  );
}
