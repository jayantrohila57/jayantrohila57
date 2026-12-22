import { getNavItem, projectsNav } from "@/data/registry/navigation-registry";
import { getAbsoluteUrl } from "@/data/registry/site";

export type BreadcrumbCrumb = { label: string; href?: string };

export function getBreadcrumbs(pathname: string): BreadcrumbCrumb[] {
  const path = pathname.split("?")[0].replace(/\/$/u, "") || "/";
  if (path === "/") return [];
  let entry = getNavItem(path);
  const crumbs: BreadcrumbCrumb[] = [];
  const visited = new Set<string>();
  while (entry && !visited.has(entry.href)) {
    visited.add(entry.href);
    crumbs.unshift({ label: entry.label, href: entry.href });
    entry = entry.parent ? getNavItem(entry.parent) : undefined;
  }
  if (!crumbs.length) {
    const home = getNavItem("/");
    if (home) crumbs.push({ label: home.label, href: home.href });
  }
  return crumbs;
}

export function getBackHref(crumbs: BreadcrumbCrumb[]): string {
  return crumbs.at(-2)?.href ?? "/";
}

export function breadcrumbListStructuredData(crumbs: BreadcrumbCrumb[]) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: crumb.href
        ? getAbsoluteUrl(crumb.href === "/" ? "" : crumb.href)
        : undefined,
    })),
  });
}

export function allWorkSlugsHaveProjects() {
  return projectsNav.every((item) => getNavItem(item.href) === item);
}
