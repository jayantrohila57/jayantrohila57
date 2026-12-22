import type { Metadata } from "next";
import { publicIdentity } from "@/data/registry/identity";
import { type StaticPagePath, staticPageSeo } from "@/data/registry/page-seo";
import type { PortfolioProject } from "@/data/registry/portfolio-types";
import { getAbsoluteUrl, siteConfig } from "@/data/registry/site";
import type { WritingPostMeta } from "@/data/registry/writing";
import {
  getGoogleSiteVerification,
  getYandexSiteVerification,
} from "@/lib/google-site-verification";
import { toMetaDescription } from "@/lib/meta-description";
import { isIndexingEnabled } from "@/lib/seo/indexing.mjs";

export const socialImageSize = { width: 1200, height: 630 } as const;
export const rootSocialImage = "/opengraph-image";
export const feedAlternates = {
  "application/rss+xml": getAbsoluteUrl("/rss.xml"),
};

export function metadataRobots(noIndex = false): Metadata["robots"] {
  if (noIndex || !isIndexingEnabled()) return { index: false, follow: false };
  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  };
}

const verification = getGoogleSiteVerification();
const yandexVerification = getYandexSiteVerification();

export const baseMetadata: Metadata = {
  metadataBase: new URL(publicIdentity.siteUrl),
  title: {
    default: siteConfig.siteTitle,
    template: `%s · ${siteConfig.siteName}`,
  },
  description: toMetaDescription(siteConfig.siteDescription),
  authors: [{ name: publicIdentity.name, url: publicIdentity.siteUrl }],
  creator: publicIdentity.name,
  publisher: publicIdentity.name,
  alternates: { types: feedAlternates },
  applicationName: publicIdentity.name,
  robots: metadataRobots(),
  verification:
    verification || yandexVerification
      ? { google: verification, yandex: yandexVerification }
      : undefined,
  formatDetection: { telephone: false },
  category: "technology",
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    siteName: publicIdentity.name,
    locale: siteConfig.seo.locale,
    title: siteConfig.siteTitle,
    description: toMetaDescription(siteConfig.siteDescription),
    images: [
      { url: rootSocialImage, ...socialImageSize, alt: siteConfig.siteTitle },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@jayant_rohila",
    title: siteConfig.siteTitle,
    description: toMetaDescription(siteConfig.siteDescription),
    images: [{ url: rootSocialImage, alt: siteConfig.siteTitle }],
  },
};

export function generatePageMetadata(options: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  article?: {
    publishedAt: string;
    updatedAt?: string;
    tags: string[];
    category: string;
  };
}): Metadata {
  const { title, path, article, image = rootSocialImage } = options;
  const description = toMetaDescription(options.description);
  const url = getAbsoluteUrl(path);
  const images = [{ url: image, ...socialImageSize, alt: title }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, types: feedAlternates },
    robots: metadataRobots(options.noIndex),
    openGraph: {
      siteName: publicIdentity.name,
      locale: siteConfig.seo.locale,
      title,
      description,
      url,
      images,
      ...(article
        ? {
            type: "article",
            publishedTime: article.publishedAt,
            modifiedTime: article.updatedAt,
            authors: [publicIdentity.siteUrl],
            tags: article.tags,
            section: article.category,
          }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      creator: "@jayant_rohila",
      title,
      description,
      images: [{ url: image, alt: title }],
    },
  };
}

export function generateStaticPageMetadata(path: StaticPagePath): Metadata {
  const entry = staticPageSeo[path];
  return generatePageMetadata({
    ...entry,
    path,
    noIndex: "noIndex" in entry ? entry.noIndex : false,
    image:
      path === "/" || path === "/subscriptions"
        ? rootSocialImage
        : `/og/page${path}`,
  });
}

export function generateProjectPageMetadata(
  project: PortfolioProject,
): Metadata {
  return generatePageMetadata({
    title:
      project.slug === "jayantrohila57"
        ? "Portfolio website case study | Jayant Rohila"
        : `${project.title} — Project case study | ${publicIdentity.name}`,
    description: project.ogDescription ?? project.summary,
    path: `/work/${project.slug}`,
    image: `/og/project/${project.slug}`,
  });
}

export function generateWritingPageMetadata(post: WritingPostMeta): Metadata {
  return generatePageMetadata({
    title: `${post.title} | ${publicIdentity.name}`,
    description: post.summary,
    path: `/writing/${post.slug}`,
    image: `/og/writing/${post.slug}`,
    article: {
      publishedAt: post.publishedAt,
      updatedAt: post.updatedAt,
      tags: post.tags,
      category: post.category,
    },
  });
}
