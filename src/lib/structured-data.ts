import { publicIdentity } from "@/data/registry/identity";
import { publicDirectory } from "@/data/registry/navigation-registry";
import type { PortfolioProject } from "@/data/registry/portfolio-types";
import { getProjectOgImage } from "@/data/registry/project-media";
import { getAbsoluteUrl, siteConfig } from "@/data/registry/site";
import type { WritingPostMeta } from "@/data/registry/writing";

const websiteId = getAbsoluteUrl("/#website");
const personId = getAbsoluteUrl("/#person");
const author = {
  "@type": "Person",
  "@id": personId,
  name: publicIdentity.name,
  url: getAbsoluteUrl("/"),
};

const withContext = (data: Record<string, unknown>) => ({
  "@context": "https://schema.org",
  ...data,
});

export function personStructuredData() {
  return withContext({
    ...author,
    jobTitle: publicIdentity.role,
    image: getAbsoluteUrl("/identity/github-avatar.jpg"),
    description: siteConfig.longDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressCountry: "IN",
    },
    sameAs: publicDirectory
      .filter((link) =>
        ["GitHub", "LinkedIn", "HackerRank"].includes(link.label),
      )
      .map((link) => link.href),
    worksFor: { "@type": "Organization", name: publicIdentity.employer },
  });
}

export function websiteStructuredData() {
  return withContext({
    "@type": "WebSite",
    "@id": websiteId,
    name: publicIdentity.name,
    url: getAbsoluteUrl("/"),
    description: siteConfig.siteDescription,
    inLanguage: "en",
    author: { "@id": personId },
    publisher: { "@id": personId },
  });
}

export function profilePageStructuredData() {
  const { "@context": _context, ...person } = personStructuredData();
  return withContext({
    "@type": "ProfilePage",
    "@id": getAbsoluteUrl("/about#webpage"),
    name: `About ${publicIdentity.name}`,
    description: siteConfig.longDescription,
    url: getAbsoluteUrl("/about"),
    mainEntity: person,
    isPartOf: {
      "@id": websiteId,
      "@type": "WebSite",
      name: publicIdentity.name,
      url: getAbsoluteUrl("/"),
    },
  });
}

export function projectWebPageStructuredData(project: PortfolioProject) {
  const url = getAbsoluteUrl(`/work/${project.slug}`);
  const imageUrl = getAbsoluteUrl(getProjectOgImage(project));
  return withContext({
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name: project.title,
    description: project.summary,
    url,
    isPartOf: { "@id": websiteId },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
    },
    mainEntity: {
      "@type": project.links.github ? "SoftwareSourceCode" : "CreativeWork",
      "@id": `${url}#project`,
      name: project.title,
      description: project.summary,
      url: project.links.live ?? url,
      ...(project.links.github ? { codeRepository: project.links.github } : {}),
      author,
      image: imageUrl,
    },
  });
}

export function articleStructuredData(post: WritingPostMeta) {
  const url = getAbsoluteUrl(`/writing/${post.slug}`);
  return withContext({
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.summary,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: post.publishedAt,
    ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
    author,
    publisher: author,
    inLanguage: "en",
    image: {
      "@type": "ImageObject",
      url: getAbsoluteUrl(`/og/writing/${post.slug}`),
      width: 1200,
      height: 630,
    },
    articleSection: post.category,
    keywords: post.tags.join(", "),
  });
}
