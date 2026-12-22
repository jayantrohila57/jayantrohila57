import type { MetadataRoute } from "next";
import { publicIdentity } from "@/data/registry/identity";
import { isIndexingEnabled } from "@/lib/seo/indexing.mjs";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexingEnabled()) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    // Let crawlers see noindex on intentionally excluded routes.
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${publicIdentity.siteUrl}/sitemap.xml`,
  };
}
