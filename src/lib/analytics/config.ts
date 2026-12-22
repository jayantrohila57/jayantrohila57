import { publicIdentity } from "@/data/registry/identity";
import { getAnalyticsCatalog } from "./catalog";
import type { AnalyticsCatalog } from "./events";

export type AnalyticsConfig = {
  googleId?: string;
  tagManagerId?: string;
  vercel: boolean;
  production: boolean;
  debug: boolean;
  canonicalOrigin: string;
  catalog: AnalyticsCatalog;
};

export function getAnalyticsConfig(): AnalyticsConfig {
  const ga = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const gtm = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  const productionOptIn = process.env.SITE_ANALYTICS_ENABLED;
  const enabled =
    productionOptIn === "true" ||
    (productionOptIn !== "false" &&
      process.env.NEXT_PUBLIC_ENABLE_ANALYTICS !== "false");
  const production =
    enabled &&
    process.env.NODE_ENV === "production" &&
    process.env.VERCEL_ENV !== "preview" &&
    process.env.VERCEL_ENV !== "development" &&
    (process.env.VERCEL_ENV === "production" ||
      process.env.SITE_INDEXING_ENABLED === "true");
  return {
    googleId: ga && /^G-[A-Z0-9]+$/u.test(ga) ? ga : undefined,
    tagManagerId: gtm && /^GTM-[A-Z0-9]+$/u.test(gtm) ? gtm : undefined,
    vercel: enabled && process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "true",
    production,
    debug: process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === "true",
    canonicalOrigin: new URL(publicIdentity.siteUrl).origin,
    catalog: getAnalyticsCatalog(),
  };
}
