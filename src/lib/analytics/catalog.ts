import {
  generateProjectPageMetadata,
  generateWritingPageMetadata,
} from "@/config/metadata";
import { anchors } from "@/data/registry/anchors";
import { contributionHistoryHref } from "@/data/registry/contribution-data";
import {
  communityRecords,
  distributionRecords,
} from "@/data/registry/distribution-data";
import { educationRecords } from "@/data/registry/education-data";
import { experienceRecords } from "@/data/registry/experience-data";
import { publicIdentity } from "@/data/registry/identity";
import {
  contactLinks,
  headerGroups,
} from "@/data/registry/navigation-registry";
import { staticPageSeo } from "@/data/registry/page-seo";
import { siteSearchIndex } from "@/data/registry/search-index";
import { getAllWorkProjects } from "@/data/registry/work";
import { getWritingPosts } from "@/data/registry/writing";
import { type AnalyticsCatalog, publicExternalTarget } from "./events";

/** Build once on the server; serialize only already-public, sanitized analytics values. */
export function getAnalyticsCatalog(): AnalyticsCatalog {
  const projects = getAllWorkProjects();
  const posts = getWritingPosts();
  const pageTitles: Record<string, string> = {};
  for (const [path, seo] of Object.entries(staticPageSeo)) {
    if (!("noIndex" in seo && seo.noIndex)) pageTitles[path] = seo.title;
  }
  for (const project of projects) {
    const title = generateProjectPageMetadata(project).title;
    pageTitles[`/work/${project.slug}`] =
      typeof title === "object" &&
      title &&
      "absolute" in title &&
      title.absolute
        ? title.absolute
        : project.title;
  }
  for (const post of posts) {
    const title = generateWritingPageMetadata(post).title;
    pageTitles[`/writing/${post.slug}`] =
      typeof title === "object" &&
      title &&
      "absolute" in title &&
      title.absolute
        ? title.absolute
        : post.title;
  }
  const external = [
    ...siteSearchIndex.map((entry) => entry.href),
    ...projects.flatMap((project) => [
      project.links.github,
      project.links.live,
      ...(project.references ?? []).map((ref) => ref.href),
    ]),
    ...posts.flatMap((post) => post.references.map((ref) => ref.href)),
    ...experienceRecords.map((entry) => entry.website),
    ...educationRecords.map((entry) =>
      entry.kind === "degree" ? entry.institutionLink.href : entry.href,
    ),
    ...distributionRecords.flatMap((entry) => [entry.href, entry.evidenceHref]),
    contributionHistoryHref,
    ...communityRecords.map((entry) => entry.href),
    ...Object.values(publicIdentity.social),
  ].filter((href): href is string => Boolean(href));
  const contactChannels: Record<string, string> = {
    LinkedIn: "linkedin",
    Telegram: "telegram",
    Instagram: "instagram",
    "X / Twitter": "twitter",
    GitHub: "github",
  };
  const contactTargets = Object.fromEntries(
    contactLinks.flatMap((entry) => {
      const target = publicExternalTarget(entry.href);
      const channel = contactChannels[entry.label];
      return target && channel ? [[target, channel]] : [];
    }),
  );
  return {
    pageTitles,
    contactTargets,
    internalTargets: [
      ...new Set([
        ...siteSearchIndex
          .filter(
            (entry) => entry.href.startsWith("/") && entry.href.includes("#"),
          )
          .map((entry) => entry.href),
        ...projects.map(
          (project) => `/open-source#contributions-${project.slug}`,
        ),
      ]),
    ],
    externalTargets: [
      ...new Set(
        external
          .map(publicExternalTarget)
          .filter((target): target is string => Boolean(target)),
      ),
    ],
    navigationTargets: [
      ...new Set([
        "mobile_menu",
        ...headerGroups.map((group) => group.item.href),
      ]),
    ],
    sharedFragments: [
      ...new Set([
        ...Object.values(anchors),
        "site-top",
        "content",
        "release-updates",
        "public-repositories",
        "development-activity",
        "article-toc",
        ...siteSearchIndex
          .filter((entry) => entry.href.startsWith("/#footer-"))
          .map((entry) => entry.href.slice(2)),
      ]),
    ],
  };
}
