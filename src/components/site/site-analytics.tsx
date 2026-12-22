"use client";

import { Analytics } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { analyticsCopy as copy } from "@/data/registry/analytics-copy";
import type { AnalyticsConfig } from "@/lib/analytics/config";
import {
  analyticsEventName,
  buildAnalyticsPayload,
  eventFromHref,
  type Interaction,
  normalizePortfolioEvent,
  type PortfolioEvent,
  publicPagePath,
  reachedScrollMilestones,
  safeContext,
  safeReferrer,
} from "@/lib/analytics/events";

type Consent = "unset" | "granted" | "denied";
type LayerEntry = Record<string, unknown> | IArguments;
const consentKey = "portfolio.analytics-consent.v1";
const preferenceContext = createContext<{ open: () => void; active: boolean }>({
  open: () => undefined,
  active: false,
});

type GoogleWindow = Window & {
  dataLayer?: LayerEntry[];
  gtag?: (...args: unknown[]) => void;
};

function googleWindow() {
  return window as GoogleWindow;
}

function initLayer() {
  const google = googleWindow();
  google.dataLayer ??= [];
  const queue = function (..._args: unknown[]) {
    // The official Google tag queue expects the arguments object.
    // biome-ignore lint/complexity/noArguments: Google gtag expects an Arguments object.
    google.dataLayer?.push(arguments);
  };
  google.gtag ??= queue;
  return google;
}

function consentState(allowed: boolean) {
  return {
    analytics_storage: allowed ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };
}

function appendTag(src: string) {
  if (document.querySelector("script[data-portfolio-google]")) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  script.dataset.portfolioGoogle = "true";
  document.head.appendChild(script);
}

function clearGoogleCookies() {
  for (const item of document.cookie.split(";")) {
    const name = item.split("=")[0]?.trim();
    if (!name || !/^(_ga(?:_|$)|_gid$|_gat(?:_|$)|_gcl_)/u.test(name)) continue;
    for (const domain of ["", `; Domain=.${window.location.hostname}`]) {
      // biome-ignore lint/suspicious/noDocumentCookie: remove analytics cookies on consent withdrawal.
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain}`;
    }
  }
}

function loadPreference(): Consent {
  try {
    const value = localStorage.getItem(consentKey);
    return value === "granted" || value === "denied" ? value : "unset";
  } catch {
    return "unset";
  }
}

export function SiteAnalytics({
  config,
  children,
}: {
  config: AnalyticsConfig;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent>("unset");
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState(false);
  const [eligible, setEligible] = useState(false);
  const [debug, setDebug] = useState(false);
  const initialized = useRef(false);
  const lastPage = useRef<string | null>(null);
  const pageReferrer = useRef("");
  const active = eligible || debug;
  const allowed = active && consent === "granted";
  const hasGoogle = Boolean(config.googleId || config.tagManagerId);
  const sendEvent = useCallback(
    (interaction: Interaction) => {
      if (!allowed || !initialized.current) return;
      const path = publicPagePath(location.pathname, config.catalog);
      if (!path) return;
      const referrer =
        lastPage.current === path
          ? pageReferrer.current
          : lastPage.current
            ? `${config.canonicalOrigin}${lastPage.current}`
            : safeReferrer(
                document.referrer,
                config.canonicalOrigin,
                location.origin,
                config.catalog,
              );
      const parameters = buildAnalyticsPayload(
        interaction,
        path,
        config.canonicalOrigin,
        referrer,
        config.catalog,
      );
      if (!parameters) return;
      if (debug)
        console.debug(
          "[portfolio analytics]",
          JSON.stringify({ event: interaction.name, ...parameters }),
        );
      const google = initLayer();
      if (config.tagManagerId || debug) {
        // GTM sees the exact same unprefixed name as direct GA4; null clears stale scroll_depth.
        google.dataLayer?.push({ event: interaction.name, ...parameters });
      } else if (config.googleId) {
        const { scroll_depth, ...rest } = parameters;
        google.gtag?.("event", interaction.name, {
          ...rest,
          ...(scroll_depth !== null ? { scroll_depth } : {}),
          send_to: config.googleId,
        });
      }
    },
    [
      allowed,
      config.canonicalOrigin,
      config.catalog,
      config.googleId,
      config.tagManagerId,
      debug,
    ],
  );

  useEffect(() => {
    const local = ["127.0.0.1", "localhost", "[::1]"].includes(
      location.hostname,
    );
    setDebug(config.debug && local);
    setEligible(
      config.production &&
        location.origin === config.canonicalOrigin &&
        (hasGoogle || config.vercel),
    );
    setConsent(loadPreference());
    setReady(true);
    function sync(event: StorageEvent) {
      if (event.key !== consentKey) return;
      const next = loadPreference();
      if (next !== "granted" && initialized.current) {
        googleWindow().gtag?.("consent", "update", consentState(false));
        clearGoogleCookies();
        location.reload();
      } else setConsent(next);
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [
    config.canonicalOrigin,
    config.debug,
    config.production,
    config.vercel,
    hasGoogle,
  ]);

  useEffect(() => {
    if (!allowed || initialized.current) return;
    const path = publicPagePath(pathname, config.catalog);
    if (!path) return;
    const google = initLayer();
    google.gtag?.("consent", "default", consentState(false));
    google.gtag?.("consent", "update", consentState(true));
    const pageLocation = `${config.canonicalOrigin}${path}`;
    google.gtag?.("set", {
      page_location: pageLocation,
      page_referrer: safeReferrer(
        document.referrer,
        config.canonicalOrigin,
        location.origin,
        config.catalog,
      ),
      page_title: config.catalog.pageTitles[path],
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    if (!debug && config.tagManagerId) {
      google.dataLayer?.push({
        "gtm.start": Date.now(),
        event: "gtm.js",
        page_location: pageLocation,
        page_referrer: safeReferrer(
          document.referrer,
          config.canonicalOrigin,
          location.origin,
          config.catalog,
        ),
        page_title: config.catalog.pageTitles[path],
        interaction_type: null,
        interaction_target: null,
        interaction_context: null,
        scroll_depth: null,
      });
      appendTag(
        `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(config.tagManagerId)}`,
      );
    } else if (!debug && config.googleId) {
      google.gtag?.("js", new Date());
      google.gtag?.("config", config.googleId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: pageLocation,
        page_referrer: safeReferrer(
          document.referrer,
          config.canonicalOrigin,
          location.origin,
          config.catalog,
        ),
        page_title: config.catalog.pageTitles[path],
      });
      appendTag(
        `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.googleId)}`,
      );
    }
    initialized.current = true;
  }, [
    allowed,
    config.canonicalOrigin,
    config.catalog,
    config.googleId,
    config.tagManagerId,
    debug,
    pathname,
  ]);

  useEffect(() => {
    const path = publicPagePath(pathname, config.catalog);
    if (!path) {
      lastPage.current = null;
      return;
    }
    if (!allowed || !initialized.current || lastPage.current === path) return;
    const frame = requestAnimationFrame(() => {
      if (
        lastPage.current === path ||
        publicPagePath(location.pathname, config.catalog) !== path
      )
        return;
      const currentReferrer = lastPage.current
        ? `${config.canonicalOrigin}${lastPage.current}`
        : safeReferrer(
            document.referrer,
            config.canonicalOrigin,
            location.origin,
            config.catalog,
          );
      lastPage.current = path;
      pageReferrer.current = currentReferrer;
      googleWindow().gtag?.("set", {
        page_location: `${config.canonicalOrigin}${path}`,
        page_referrer: currentReferrer,
        page_title: config.catalog.pageTitles[path],
      });
      sendEvent({
        name: "page_view",
        type: "view",
        target: path,
        context: "page",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [allowed, config.canonicalOrigin, config.catalog, pathname, sendEvent]);

  useEffect(() => {
    if (!allowed) return;
    function onEvent(event: Event) {
      const path = publicPagePath(location.pathname, config.catalog);
      if (!initialized.current || !path) return;
      const detail = (event as CustomEvent<PortfolioEvent>).detail;
      if (!detail || typeof detail !== "object") return;
      for (const interaction of normalizePortfolioEvent(
        detail,
        path,
        location.origin,
        config.catalog,
      ))
        sendEvent(interaction);
    }
    function onClick(event: MouseEvent) {
      if (event.type === "auxclick" && event.button !== 1) return;
      const path = publicPagePath(location.pathname, config.catalog);
      const anchor =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href]")
          : null;
      if (!path || !anchor || anchor.hasAttribute("data-analytics-ignore-link"))
        return;
      const explicit = anchor.closest<HTMLElement>("[data-analytics-context]")
        ?.dataset.analyticsContext;
      const context = safeContext(
        explicit ??
          (anchor.closest("[data-site-cta]")
            ? "cta"
            : anchor.closest("footer")
              ? "footer"
              : anchor.closest("header")
                ? "header"
                : path === "/elsewhere"
                  ? "directory"
                  : "content"),
      );
      const interaction = eventFromHref(
        anchor.href,
        path,
        location.origin,
        config.catalog,
        context,
      );
      if (interaction) sendEvent(interaction);
    }
    function onDetailsToggle(event: Event) {
      const target = event.target;
      if (!(target instanceof HTMLDetailsElement)) return;
      const id = target.dataset.analyticsSection;
      const path = publicPagePath(location.pathname, config.catalog);
      if (!id || !path) return;
      for (const interaction of normalizePortfolioEvent(
        {
          name: "section_toggle",
          id,
          action: target.open ? "expand" : "collapse",
          context: target.closest("footer") ? "footer" : "content",
        },
        path,
        location.origin,
        config.catalog,
      ))
        sendEvent(interaction);
    }
    document.addEventListener("toggle", onDetailsToggle, true);
    window.addEventListener(analyticsEventName, onEvent);
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      window.removeEventListener(analyticsEventName, onEvent);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
      document.removeEventListener("toggle", onDetailsToggle, true);
    };
  }, [allowed, config.catalog, sendEvent]);

  useEffect(() => {
    const path = publicPagePath(pathname, config.catalog);
    if (!allowed || !path) return;
    const reported = new Set<number>();
    let frame = 0;
    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (
          !initialized.current ||
          publicPagePath(location.pathname, config.catalog) !== path
        )
          return;
        const root = document.scrollingElement;
        if (!root) return;
        for (const scrollDepth of reachedScrollMilestones(
          root.scrollTop,
          root.scrollHeight - root.clientHeight,
          reported,
        )) {
          reported.add(scrollDepth);
          sendEvent({
            name: "scroll_depth",
            type: "scroll",
            target: "page",
            context: "content",
            scrollDepth,
          });
        }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [allowed, config.catalog, pathname, sendEvent]);

  function choose(next: Consent) {
    try {
      localStorage.setItem(consentKey, next);
    } catch {
      // Keep the preference in memory for this visit if storage is unavailable.
    }
    if (next === "denied" && initialized.current) {
      if (config.googleId)
        Reflect.set(window, `ga-disable-${config.googleId}`, true);
      googleWindow().gtag?.("consent", "update", consentState(false));
      clearGoogleCookies();
      if (!debug) {
        location.reload();
        return;
      }
      initialized.current = false;
      lastPage.current = null;
      pageReferrer.current = "";
    }
    setConsent(next);
    setSettings(false);
  }

  return (
    <preferenceContext.Provider
      value={{ open: () => setSettings(true), active }}
    >
      {children}
      {ready && active && (settings || consent === "unset") && (
        <aside
          aria-label={copy.title}
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-sm flex-col gap-2 sm:gap-3 rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-lg sm:inset-x-auto sm:right-4 sm:bottom-4 sm:mx-0"
        >
          <div className="min-w-0">
            <p className="text-sm font-semibold">{copy.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {copy.description}{" "}
              <a href="/privacy" className="underline underline-offset-2">
                {copy.privacy}
              </a>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="min-h-11 sm:min-h-0"
              onClick={() => choose("denied")}
            >
              {copy.reject}
            </Button>
            <Button
              type="button"
              size="lg"
              className="min-h-11 sm:min-h-0"
              onClick={() => choose("granted")}
            >
              {copy.accept}
            </Button>
          </div>
        </aside>
      )}
      {allowed &&
        eligible &&
        config.vercel &&
        publicPagePath(pathname, config.catalog) && (
          <Analytics
            beforeSend={(event) => {
              const url = new URL(event.url, config.canonicalOrigin);
              const path = publicPagePath(url.pathname, config.catalog);
              return path
                ? { ...event, url: `${config.canonicalOrigin}${path}` }
                : null;
            }}
          />
        )}
    </preferenceContext.Provider>
  );
}

export function CookieSettings() {
  const { open, active } = useContext(preferenceContext);
  return active ? (
    <button
      type="button"
      onClick={open}
      className="min-h-8 text-xs text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4 pointer-coarse:min-h-11"
    >
      {copy.settings}
    </button>
  ) : null;
}
