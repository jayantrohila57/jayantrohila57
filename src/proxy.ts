import { type NextRequest, NextResponse } from "next/server";

const routes: Record<string, string[]> = JSON.parse(
  process.env.PORTFOLIO_PUBLIC_ROUTE_SLUGS ?? "{}",
);

// Check only the two registry-backed detail routes before sending a PPR shell.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const [_, collection, encoded] = path.split("/");
  if (
    !collection ||
    !encoded ||
    !Object.hasOwn(routes, collection.toLowerCase())
  )
    return NextResponse.next();
  let slug: string;
  try {
    slug = decodeURIComponent(encoded).toLowerCase();
  } catch {
    slug = "";
  }
  const normalizedCollection = collection.toLowerCase();
  if (routes[normalizedCollection]?.includes(slug)) {
    const canonical = `/${normalizedCollection}/${slug}`;
    if (path !== canonical) {
      const url = request.nextUrl.clone();
      url.pathname = canonical;
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = "/portfolio-route-not-found";
  url.search = "";
  return NextResponse.rewrite(url, {
    status: 404,
    headers: {
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "private, no-store",
    },
  });
}

export const config = {
  matcher: ["/work/:slug", "/writing/:slug"],
};
