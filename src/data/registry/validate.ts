import { existsSync } from "node:fs";
import { join } from "node:path";
import { legalLinks, rssNav } from "./legal";
import { linkCategories } from "./link-categories";
import {
  contactNav,
  homeNav,
  mainNav,
  openSourceNav,
  profileNav,
  resumeFile,
  resumeNav,
  skillsNav,
  updatesNav,
} from "./navigation";
import { REGISTRY_CONTENT_ROOT } from "./paths";
import { personalNav } from "./personal";
import { publicLinks } from "./public-links";
import { brandAssets } from "./svgl-assets";

export function validatePublicRegistry() {
  const categories = new Map<string, ReadonlySet<string>>(
    linkCategories.map(({ id, subcategories }) => [
      id,
      new Set(subcategories.map(([key]) => key)),
    ]),
  );
  if (categories.size !== linkCategories.length)
    throw new Error("Duplicate public link category");
  const seen = new Set<string>();
  for (const link of publicLinks) {
    if (!categories.get(link.category)?.has(link.subcategory))
      throw new Error(`Unrecognized category for ${link.title}`);
    const url = new URL(link.href);
    if (url.protocol !== "https:" || url.username || url.password || url.port)
      throw new Error(`Invalid public URL for ${link.title}`);
    const key = `${url.origin}${url.pathname.replace(/\/$/u, "")}${url.search}${url.hash}`;
    if (seen.has(key)) throw new Error(`Duplicate public link: ${link.title}`);
    seen.add(key);
  }
  const routes = [
    homeNav,
    ...mainNav,
    ...profileNav,
    personalNav,
    skillsNav,
    updatesNav,
    openSourceNav,
    resumeNav,
    contactNav,
    resumeFile,
    ...legalLinks,
    rssNav,
  ];
  const paths = new Set<string>(routes.map(({ href }) => href));
  if (paths.size !== routes.length) throw new Error("Duplicate registry route");
  for (const route of routes) {
    if ("parent" in route && !paths.has(route.parent))
      throw new Error(`Missing parent for ${route.href}`);
  }
  for (const collection of ["work", "writing", "stack", "updates"]) {
    if (!existsSync(join(process.cwd(), REGISTRY_CONTENT_ROOT, collection)))
      throw new Error(`Missing registry collection: ${collection}`);
  }
  for (const asset of Object.values(brandAssets)) {
    for (const url of Object.values(asset)) {
      if (!existsSync(join(process.cwd(), "public", url)))
        throw new Error(`Missing registry brand asset: ${url}`);
    }
  }
}
