import { fetchPublic, isRasterImage } from "@/lib/link-preview/public-fetch";
import { getLinkPreview, isAllowedPreview } from "@/lib/link-preview/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function mediaLink(
  href: string,
  kind: "image" | "logo",
  source: string | undefined,
) {
  if (!source || source.startsWith("/")) return source;
  return `/api/link-preview?${new URLSearchParams({ href, asset: kind })}`;
}

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const href = query.get("href") ?? "";
  if (!isAllowedPreview(href)) return new Response(null, { status: 404 });

  const metadata = await getLinkPreview(href);
  const asset = query.get("asset");
  if (asset) {
    const source =
      asset === "image"
        ? metadata.image
        : asset === "logo"
          ? metadata.logo
          : undefined;
    if (!source?.startsWith("https://"))
      return new Response(null, { status: 404 });
    try {
      const { body, contentType } = await fetchPublic(new URL(source), "image");
      if (!isRasterImage(body, contentType))
        return new Response(null, { status: 404 });
      return new Response(new Uint8Array(body), {
        headers: {
          "Content-Type": contentType,
          "X-Content-Type-Options": "nosniff",
          "Cache-Control": "public, max-age=3600",
        },
      });
    } catch {
      return new Response(null, {
        status: 404,
        headers: { "Cache-Control": "public, max-age=300" },
      });
    }
  }
  return Response.json(
    {
      ...metadata,
      image: mediaLink(href, "image", metadata.image),
      logo: mediaLink(href, "logo", metadata.logo),
    },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
