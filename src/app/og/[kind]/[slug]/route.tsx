import { type StaticPagePath, staticPageSeo } from "@/data/registry/page-seo";
import { getAllWorkProjects, getWorkProject } from "@/data/registry/work";
import { getWritingPost, getWritingPosts } from "@/data/registry/writing";
import { toMetaDescription } from "@/lib/meta-description";
import { createSocialImage } from "@/lib/seo/social-image";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...Object.entries(staticPageSeo)
      .filter(
        ([path, seo]) => path !== "/" && !("noIndex" in seo && seo.noIndex),
      )
      .map(([path]) => ({ kind: "page", slug: path.slice(1) })),
    ...getAllWorkProjects().map(({ slug }) => ({ kind: "project", slug })),
    ...getWritingPosts().map(({ slug }) => ({ kind: "writing", slug })),
  ];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ kind: string; slug: string }> },
) {
  const { kind, slug } = await params;
  if (kind === "page") {
    const path = `/${slug}` as StaticPagePath;
    if (Object.hasOwn(staticPageSeo, path)) {
      const seo = staticPageSeo[path];
      if (!("noIndex" in seo && seo.noIndex))
        return createSocialImage({
          title: seo.title.replace(/ \| Jayant Rohila$/, ""),
          description: seo.description,
          eyebrow: "Portfolio",
        });
    }
  } else if (kind === "project") {
    const project = getWorkProject(slug);
    if (project) {
      return createSocialImage({
        title: project.title,
        description: toMetaDescription(project.summary),
        eyebrow: "Project case study",
      });
    }
  } else if (kind === "writing") {
    const post = getWritingPost(slug);
    if (post) {
      return createSocialImage({
        title: post.meta.title,
        description: toMetaDescription(post.meta.summary),
        eyebrow:
          post.meta.format === "note"
            ? "Engineering notes"
            : "Engineering article",
      });
    }
  }
  return new Response("Not found", { status: 404 });
}
