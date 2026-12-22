import { type DefaultTreeAdapterTypes, parse } from "parse5";
import { educationRecords } from "@/data/registry/education-data";
import { experienceRecords } from "@/data/registry/experience-data";
import { publicIdentity } from "@/data/registry/identity";
import {
  getNavItem,
  navigationRegistry,
} from "@/data/registry/navigation-registry";
import { getProjectPreview } from "@/data/registry/project-media";
import { repositoryActionLinks } from "@/data/registry/repository-data";
import { getAllWorkProjects } from "@/data/registry/work";
import { getWritingPosts } from "@/data/registry/writing";
import { fetchPublic, httpsUrl } from "./public-fetch";
import type { LinkPreviewData } from "./types";

type Metadata = LinkPreviewData;
type Element = DefaultTreeAdapterTypes.Element;

const ttl = 60 * 60 * 1000;
const errorTtl = 10 * 60 * 1000;
const allowed = new Set([
  ...navigationRegistry
    .filter((item) => item.kind === "external")
    .map((item) => item.href),
  ...repositoryActionLinks.map((item) => item.href),
  ...experienceRecords.map((item) => item.website),
  ...getWritingPosts().flatMap((post) =>
    post.references.map((reference) => reference.href),
  ),
  ...educationRecords.map((item) =>
    item.kind === "degree" ? item.institutionLink.href : item.href,
  ),
  ...getAllWorkProjects().flatMap((project) =>
    [
      project.links.github,
      project.links.live,
      ...(project.references ?? []).map((ref) => ref.href),
    ].filter((url): url is string => Boolean(url)),
  ),
]);
const projects = new Map(
  getAllWorkProjects().map((item) => [`/work/${item.slug}`, item]),
);
const cache = new Map<string, { expires: number; value: Promise<Metadata> }>();

function clip(value: string | undefined, max: number) {
  return value?.replace(/\s+/gu, " ").trim().slice(0, max) || undefined;
}

export function isAllowedPreview(href: string) {
  return (
    href.length <= 2048 &&
    (allowed.has(href) ||
      (href.startsWith("/") &&
        !href.startsWith("//") &&
        Boolean(getNavItem(href))))
  );
}

function readMeta(body: Buffer, url: URL): Metadata {
  const doc = parse(body.toString("utf8"));
  const html = doc.childNodes.find(
    (node): node is Element => "tagName" in node && node.tagName === "html",
  );
  const head = html?.childNodes.find(
    (node): node is Element => "tagName" in node && node.tagName === "head",
  );
  const values = new Map<string, string>();
  let title: string | undefined;
  let logo: string | undefined;
  for (const el of head?.childNodes ?? []) {
    if (!("tagName" in el)) continue;
    const attrs = new Map(
      el.attrs.map(({ name, value }) => [name.toLowerCase(), value]),
    );
    if (el.tagName === "title")
      title = el.childNodes
        .map((text) => ("value" in text ? text.value : ""))
        .join("");
    if (el.tagName === "meta") {
      const key = (attrs.get("property") ?? attrs.get("name"))?.toLowerCase();
      const content = attrs.get("content");
      if (key && content && !values.has(key)) values.set(key, content);
    }
    if (
      el.tagName === "link" &&
      /(?:^|\s)(?:icon|apple-touch-icon)(?:\s|$)/u.test(attrs.get("rel") ?? "")
    ) {
      logo ??= httpsUrl(attrs.get("href"), url)?.href;
    }
  }
  const pageTitle = clip(
    values.get("og:title") ?? values.get("twitter:title") ?? title,
    180,
  );
  if (
    pageTitle &&
    /^(?:just a moment|access denied|attention required|login|log in|sign in|error|forbidden|page not found)(?:[.! ]|$)/iu.test(
      pageTitle,
    )
  )
    return {};
  return {
    title: pageTitle,
    description: clip(
      values.get("og:description") ??
        values.get("twitter:description") ??
        values.get("description"),
      340,
    ),
    siteName: clip(values.get("og:site_name"), 70),
    image: httpsUrl(
      values.get("og:image:secure_url") ??
        values.get("og:image") ??
        values.get("twitter:image"),
      url,
    )?.href,
    logo,
  };
}

export function getLinkPreview(href: string): Promise<Metadata> {
  if (!isAllowedPreview(href)) return Promise.resolve({});
  const entry = getNavItem(href);
  if (href.startsWith("/")) {
    const project = projects.get(href);
    return Promise.resolve({
      title: entry?.label,
      description: entry?.description,
      siteName: publicIdentity.name,
      image:
        project && getProjectPreview(project.slug)?.kind === "screenshot"
          ? getProjectPreview(project.slug)?.src
          : undefined,
    });
  }
  const hit = cache.get(href);
  if (hit && hit.expires > Date.now()) return hit.value;
  const record = {
    expires: Date.now() + ttl,
    value: Promise.resolve<Metadata>({}),
  };
  record.value = fetchPublic(new URL(href), "html")
    .then(({ body, url }) => readMeta(body, url))
    .catch(() => {
      record.expires = Date.now() + errorTtl;
      return {};
    });
  cache.set(href, record);
  return record.value;
}
