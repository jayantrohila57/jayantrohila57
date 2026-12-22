export type AnalyticsCatalog = {
  pageTitles: Readonly<Record<string, string>>;
  internalTargets: readonly string[];
  externalTargets: readonly string[];
  contactTargets: Readonly<Record<string, string>>;
  navigationTargets: readonly string[];
  sharedFragments: readonly string[];
};

const contexts = [
  "page",
  "header",
  "desktop_nav",
  "mobile_nav",
  "footer",
  "hero",
  "cta",
  "breadcrumb",
  "content",
  "directory",
  "command_search",
  "newsletter",
  "toc",
] as const;
export type AnalyticsContext = (typeof contexts)[number];

export type PortfolioEvent =
  | { name: "newsletter_signup" }
  | { name: "search_open" }
  | { name: "search_result_select"; href: string }
  | {
      name: "navigation_toggle";
      target: string;
      action: "open" | "close";
      context: "desktop_nav" | "mobile_nav";
    }
  | {
      name: "section_toggle";
      id: string;
      action: "expand" | "collapse";
      context: "content" | "footer" | "toc";
    }
  | { name: "anchor_copy"; id: string; context: AnalyticsContext }
  | {
      name: "theme_change";
      mode: "light" | "dark" | "system";
      context: "header" | "footer";
    };

export type AnalyticsEventName =
  | "page_view"
  | "link_click"
  | "contact_click"
  | "resume_download"
  | "newsletter_signup"
  | "navigation_toggle"
  | "search_open"
  | "search_result_select"
  | "section_toggle"
  | "anchor_copy"
  | "theme_change"
  | "scroll_depth";

export type Interaction = {
  name: AnalyticsEventName;
  type: string;
  target: string;
  context: AnalyticsContext;
  scrollDepth?: number;
};
export type AnalyticsPayload = {
  page_location: string;
  page_referrer: string;
  page_title: string;
  interaction_type: string;
  interaction_target: string;
  interaction_context: AnalyticsContext;
  scroll_depth: number | null;
};

export const analyticsEventName = "portfolio:analytics";
export const scrollMilestones = [25, 50, 75, 90, 100] as const;

/** Component signals stay local until the consent gate normalizes them. */
export function trackPortfolioEvent(event: PortfolioEvent) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<PortfolioEvent>(analyticsEventName, { detail: event }),
  );
}

export function safeContext(value: unknown): AnalyticsContext {
  return contexts.includes(value as AnalyticsContext)
    ? (value as AnalyticsContext)
    : "content";
}

/** A route must be a real, public registry page rather than a guessed slug. */
export function publicPagePath(
  path: string,
  catalog: AnalyticsCatalog,
): string | null {
  if (
    typeof path !== "string" ||
    !path.startsWith("/") ||
    path.startsWith("//")
  )
    return null;
  const normalized = path === "/" ? path : path.replace(/\/$/u, "");
  return Object.hasOwn(catalog.pageTitles, normalized) ? normalized : null;
}

function contactMethod(url: URL): string | null {
  if (url.protocol === "mailto:") return "email";
  if (url.protocol === "tel:") return "phone";
  if (
    url.protocol === "https:" &&
    ["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)
  )
    return "whatsapp";
  return null;
}

/** Strip every query/hash. Never emit credentials or contact values. */
export function publicExternalTarget(href: string): string | null {
  try {
    const url = new URL(href);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.port ||
      contactMethod(url)
    )
      return null;
    return `${url.origin}${url.pathname}`;
  } catch {
    return null;
  }
}

export function publicFragment(
  path: string,
  hash: string,
  catalog: AnalyticsCatalog,
): string | null {
  if (!publicPagePath(path, catalog) || typeof hash !== "string") return null;
  try {
    const fragment = decodeURIComponent(hash.replace(/^#/u, ""));
    if (
      !fragment ||
      !/^[\p{L}\p{N}_-]+$/u.test(fragment) ||
      fragment.length > 180
    )
      return null;
    const target = `${path}#${fragment}`;
    return catalog.internalTargets.includes(target) ||
      catalog.sharedFragments.includes(fragment)
      ? target
      : null;
  } catch {
    return null;
  }
}

export function eventFromHref(
  href: string,
  currentPath: string,
  origin: string,
  catalog: AnalyticsCatalog,
  context: AnalyticsContext,
): Interaction | null {
  if (typeof href !== "string" || !publicPagePath(currentPath, catalog))
    return null;
  try {
    const url = new URL(href, `${origin}${currentPath}`);
    const method = contactMethod(url);
    if (method)
      return {
        name: "contact_click",
        type: "contact",
        target: method,
        context,
      };
    if (url.origin === origin) {
      if (url.pathname === "/resume.pdf")
        return {
          name: "resume_download",
          type: "download",
          target: "/resume.pdf",
          context,
        };
      if (url.pathname === "/rss.xml")
        return {
          name: "link_click",
          type: "file",
          target: "/rss.xml",
          context,
        };
      const path = publicPagePath(url.pathname, catalog);
      if (!path) return null;
      const target = url.hash ? publicFragment(path, url.hash, catalog) : null;
      return {
        name: "link_click",
        type: target ? "section" : "internal",
        target: target ?? path,
        context,
      };
    }
    const target = publicExternalTarget(href);
    if (!target || !catalog.externalTargets.includes(target)) return null;
    // Public social contact methods in explicit contact areas are channels only.
    if (context === "cta" || currentPath === "/contact") {
      const method = Object.hasOwn(catalog.contactTargets, target)
        ? catalog.contactTargets[target]
        : null;
      if (method)
        return {
          name: "contact_click",
          type: "contact",
          target: method,
          context,
        };
    }
    return { name: "link_click", type: "external", target, context };
  } catch {
    return null;
  }
}

/** Runtime validation of every locally dispatched component signal. */
export function normalizePortfolioEvent(
  event: PortfolioEvent,
  path: string,
  origin: string,
  catalog: AnalyticsCatalog,
): Interaction[] {
  if (!event || !publicPagePath(path, catalog)) return [];
  switch (event.name) {
    case "newsletter_signup":
      return [
        {
          name: event.name,
          type: "success",
          target: "newsletter",
          context: "newsletter",
        },
      ];
    case "search_open":
      return [
        {
          name: event.name,
          type: "open",
          target: "site_search",
          context: "command_search",
        },
      ];
    case "search_result_select": {
      const interaction = eventFromHref(
        event.href,
        path,
        origin,
        catalog,
        "command_search",
      );
      if (!interaction) return [];
      const result: Interaction = {
        ...interaction,
        name: "search_result_select",
      };
      // Selecting a conversion via the command menu is also a real conversion.
      return interaction.name === "contact_click" ||
        interaction.name === "resume_download"
        ? [result, interaction]
        : [result];
    }
    case "navigation_toggle":
      if (
        !["open", "close"].includes(event.action) ||
        !["desktop_nav", "mobile_nav"].includes(event.context) ||
        !catalog.navigationTargets.includes(event.target)
      )
        return [];
      return [
        {
          name: event.name,
          type: event.action,
          target: event.target,
          context: event.context,
        },
      ];
    case "section_toggle": {
      const target = publicFragment(path, event.id, catalog);
      if (
        !target ||
        !["expand", "collapse"].includes(event.action) ||
        !["content", "footer", "toc"].includes(event.context)
      )
        return [];
      return [
        {
          name: event.name,
          type: event.action,
          target,
          context: event.context,
        },
      ];
    }
    case "anchor_copy": {
      const target = publicFragment(path, event.id, catalog);
      return target
        ? [
            {
              name: event.name,
              type: "copy",
              target,
              context: safeContext(event.context),
            },
          ]
        : [];
    }
    case "theme_change":
      if (
        !["light", "dark", "system"].includes(event.mode) ||
        !["header", "footer"].includes(event.context)
      )
        return [];
      return [
        {
          name: event.name,
          type: "select",
          target: event.mode,
          context: event.context,
        },
      ];
    default:
      return [];
  }
}

/** Referrer paths are never accepted from external origins. */
export function safeReferrer(
  input: string,
  canonicalOrigin: string,
  actualOrigin: string,
  catalog: AnalyticsCatalog,
): string {
  if (!input) return "";
  try {
    const url = new URL(input);
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username ||
      url.password
    )
      return "";
    if ([actualOrigin, canonicalOrigin].includes(url.origin)) {
      const path = publicPagePath(url.pathname, catalog);
      return path ? `${canonicalOrigin}${path}` : "";
    }
    return url.origin;
  } catch {
    return "";
  }
}

export function buildAnalyticsPayload(
  interaction: Interaction,
  path: string,
  canonicalOrigin: string,
  referrer: string,
  catalog: AnalyticsCatalog,
): AnalyticsPayload | null {
  const page = publicPagePath(path, catalog);
  if (!page) return null;
  return {
    page_location: `${canonicalOrigin}${page}`,
    page_referrer: safeReferrer(
      referrer,
      canonicalOrigin,
      canonicalOrigin,
      catalog,
    ),
    page_title: catalog.pageTitles[page],
    interaction_type: interaction.type,
    interaction_target: interaction.target,
    interaction_context: interaction.context,
    // Explicit null resets GTM's persisted data-layer variable on every non-scroll event.
    scroll_depth:
      interaction.name === "scroll_depth"
        ? (interaction.scrollDepth ?? null)
        : null,
  };
}

export function reachedScrollMilestones(
  scrollTop: number,
  scrollableHeight: number,
  reported: ReadonlySet<number>,
): number[] {
  if (
    !Number.isFinite(scrollTop) ||
    !Number.isFinite(scrollableHeight) ||
    scrollableHeight <= 0
  )
    return [];
  const depth = Math.min(
    100,
    Math.max(0, (scrollTop / scrollableHeight) * 100),
  );
  return scrollMilestones.filter(
    (milestone) => depth + 0.5 >= milestone && !reported.has(milestone),
  );
}
