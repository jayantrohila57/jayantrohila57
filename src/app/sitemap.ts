import type { MetadataRoute } from "next";
import { staticPageSeo } from "@/data/registry/page-seo";
import { getAbsoluteUrl } from "@/data/registry/site";
import { getAllWorkProjects } from "@/data/registry/work";
import { getWritingPosts } from "@/data/registry/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.entries(staticPageSeo)
      .filter(([, seo]) => !("noIndex" in seo && seo.noIndex))
      .map(([path]) => ({ url: getAbsoluteUrl(path) })),
    ...getAllWorkProjects().map((project) => ({
      url: getAbsoluteUrl(`/work/${project.slug}`),
    })),
    ...getWritingPosts().map((post) => ({
      url: getAbsoluteUrl(`/writing/${post.slug}`),
      lastModified: post.updatedAt ?? post.publishedAt,
    })),
  ];
}
