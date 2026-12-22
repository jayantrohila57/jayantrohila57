import { educationNav } from "./navigation";
import type { SearchEntry } from "./search-index";

export const searchZones = [
  {
    id: "pages",
    label: "Pages & sections",
    shortLabel: "Pages",
    description: "Site pages, résumé, and navigation",
  },
  {
    id: "work",
    label: "Projects & writing",
    shortLabel: "Work & writing",
    description: "Projects, posts, technologies, and source code",
  },
  {
    id: "profiles",
    label: "Profiles & support",
    shortLabel: "Profiles",
    description: "Social profiles, communities, and ways to support me",
  },
] as const;
export type SearchZone = (typeof searchZones)[number]["id"];

export function zoneForSearchEntry(entry: SearchEntry): SearchZone {
  if (
    entry.category &&
    ["professional", "social", "support"].includes(entry.category)
  )
    return "profiles";
  if (
    entry.href === "/elsewhere" ||
    entry.href.startsWith("/elsewhere#") ||
    entry.href === "/contact#support-work"
  ) {
    return "profiles";
  }
  if (
    entry.category &&
    ["writing", "open-source", "activity"].includes(entry.category)
  )
    return "work";
  if (entry.parent === educationNav.href) return "pages";
  if (
    /^\/(work|writing)(?:[/#]|$)/u.test(entry.href) ||
    entry.kind === "external"
  )
    return "work";
  return "pages";
}
