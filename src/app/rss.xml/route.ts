import { publicIdentity } from "@/data/registry/identity";
import { getWritingPosts } from "@/data/registry/writing";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const base = publicIdentity.siteUrl;
  const posts = getWritingPosts().sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const items = posts
    .map((post) => {
      const url = `${base}/writing/${post.slug}`;
      return `<item><title>${escapeXml(post.title)}</title><link>${escapeXml(url)}</link><guid isPermaLink="true">${escapeXml(url)}</guid><description>${escapeXml(post.summary)}</description><pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate></item>`;
    })
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(publicIdentity.name)} — Writing</title><link>${base}/writing</link><description>Engineering notes and project updates.</description><language>en</language><atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    },
  );
}
