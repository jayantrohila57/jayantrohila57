import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndexLinks } from "@/components/site/index-links";
import { PageFrame } from "@/components/site/page-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { anchors } from "@/data/registry/anchors";
import { identityPageTitle } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";
import { getWritingPost, getWritingPosts } from "@/data/registry/writing";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getWritingPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getWritingPost((await params).slug);
  return post ? { title: identityPageTitle(post.meta.title) } : {};
}

export default async function ArticlePage({ params }: Props) {
  const post = getWritingPost((await params).slug);
  if (!post) notFound();
  const Body = post.doc.body;
  return (
    <PageFrame
      path={`/writing/${post.meta.slug}`}
      eyebrow={`${pageRegistry.article.eyebrow} / ${post.meta.readingTimeMinutes} min read`}
      title={post.meta.title}
      description={post.meta.summary}
    >
      <article className="max-w-3xl space-y-5 leading-relaxed text-pretty [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:font-semibold [&_li]:ms-5 [&_li]:list-disc [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:border [&_pre]:bg-muted [&_pre]:p-3 [&_pre]:text-sm">
        <Body
          components={{
            h2: ({ id, children, ...props }) =>
              id ? (
                <SectionHeading id={id} {...props}>
                  {children}
                </SectionHeading>
              ) : (
                <h2 {...props}>{children}</h2>
              ),
            h3: ({ id, children, ...props }) =>
              id ? (
                <SectionHeading as="h3" id={id} {...props}>
                  {children}
                </SectionHeading>
              ) : (
                <h3 {...props}>{children}</h3>
              ),
            h4: ({ id, children, ...props }) =>
              id ? (
                <SectionHeading as="h4" id={id} {...props}>
                  {children}
                </SectionHeading>
              ) : (
                <h4 {...props}>{children}</h4>
              ),
          }}
        />
      </article>
      <div className="mt-10 border-t border-border pt-2">
        <SectionHeading
          id={anchors.articleLinks}
          className="mb-2 text-lg font-semibold"
        >
          {pageRegistry.article.linksLabel}
        </SectionHeading>
        <IndexLinks
          label={pageRegistry.article.linksLabel}
          items={[pageRegistry.article.back]}
        />
      </div>
    </PageFrame>
  );
}
