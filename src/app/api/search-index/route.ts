import { siteSearchIndex } from "@/data/registry/search-index";

export function GET() {
  return Response.json(siteSearchIndex, {
    headers: {
      "Cache-Control":
        "public, max-age=300, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
