/** Shared by Next config and App Router; local/preview stays unindexable by default. */
export function isIndexingEnabled(env = process.env) {
  if (env.NODE_ENV !== "production" || env.SITE_INDEXING_ENABLED !== "true") {
    return false;
  }
  if (env.VERCEL || env.VERCEL_ENV) return env.VERCEL_ENV === "production";
  return true;
}
