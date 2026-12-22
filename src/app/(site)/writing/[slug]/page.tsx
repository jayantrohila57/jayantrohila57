import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCodeBlock } from "@/components/site/article/code-block";
import {
  ArticleCallout,
  ArticleLink,
  ArticleTable,
  ReferenceLink,
} from "@/components/site/article/content";
import { ArticleTOC } from "@/components/site/article/table-of-contents";
import { IndexLinks } from "@/components/site/index-links";
import { JsonLd } from "@/components/site/json-ld";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { SectionHeading } from "@/components/site/section-heading";
import { generateWritingPageMetadata } from "@/config/metadata";
import { anchors } from "@/data/registry/anchors";
import { pageRegistry } from "@/data/registry/pages";
import {
  getRelatedWriting,
  getWritingPost,
  getWritingPosts,
} from "@/data/registry/writing";
import { articleStructuredData } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getWritingPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getWritingPost((await params).slug);
  if (!post) notFound();
  return generateWritingPageMetadata(post.meta);
}

export default async function ArticlePage({ params }: Props) {
  const post = getWritingPost((await params).slug);
  if (!post) notFound();
  const { meta, doc } = post;
  const Body = doc.body;
  const related = getRelatedWriting(meta);
  const copy = pageRegistry.article;
  const toc = [
    ...doc.toc,
    ...(meta.references.length
      ? [
          {
            title: copy.referencesLabel,
            url: `#${anchors.articleReferences}`,
            depth: 2,
          },
        ]
      : []),
    { title: copy.linksLabel, url: `#${anchors.articleLinks}`, depth: 2 },
  ];
  const published = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(`${meta.publishedAt}T00:00:00Z`));

  return (
    <PageFrame
      path={`/writing/${meta.slug}`}
      eyebrow={`${copy.eyebrow} / ${meta.readingTimeMinutes} min read`}
      title={meta.title}
      description={meta.summary}
      variant="reading"
    >
      <JsonLd data={articleStructuredData(meta)} />
      <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-14">
        <div className="min-w-0 max-w-3xl space-y-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span>
              {copy.publishedLabel}{" "}
              <time dateTime={meta.publishedAt}>{published}</time>
            </span>
            <ul className="flex flex-wrap gap-1.5">
              {meta.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border px-2 py-1"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          </div>
          <ArticleTOC toc={toc} mobile />
          <article className="article-prose min-w-0 space-y-5 text-[15px] leading-7 text-pretty">
            <Body
              components={{
                h2: ({ id, children, className, ...props }) =>
                  id ? (
                    <SectionHeading
                      id={id}
                      className={cn(
                        "mt-10 text-2xl leading-tight font-semibold tracking-tight",
                        className,
                      )}
                      {...props}
                    >
                      {children}
                    </SectionHeading>
                  ) : (
                    <h2
                      className="mt-10 text-2xl leading-tight font-semibold tracking-tight"
                      {...props}
                    >
                      {children}
                    </h2>
                  ),
                h3: ({ id, children, className, ...props }) =>
                  id ? (
                    <SectionHeading
                      as="h3"
                      id={id}
                      className={cn(
                        "mt-7 text-xl font-semibold tracking-tight",
                        className,
                      )}
                      {...props}
                    >
                      {children}
                    </SectionHeading>
                  ) : (
                    <h3
                      className="mt-7 text-xl font-semibold tracking-tight"
                      {...props}
                    >
                      {children}
                    </h3>
                  ),
                h4: ({ id, children, className, ...props }) =>
                  id ? (
                    <SectionHeading
                      as="h4"
                      id={id}
                      className={cn("mt-6 text-lg font-semibold", className)}
                      {...props}
                    >
                      {children}
                    </SectionHeading>
                  ) : (
                    <h4 className="mt-6 text-lg font-semibold" {...props}>
                      {children}
                    </h4>
                  ),
                pre: ArticleCodeBlock,
                a: ArticleLink,
                ul: ({ className, ...props }) => (
                  <ul
                    {...props}
                    className={cn(
                      "list-disc space-y-1.5 ps-5 marker:text-muted-foreground",
                      className,
                    )}
                  />
                ),
                ol: ({ className, ...props }) => (
                  <ol
                    {...props}
                    className={cn(
                      "list-decimal space-y-1.5 ps-5 marker:text-muted-foreground",
                      className,
                    )}
                  />
                ),
                blockquote: ({ className, ...props }) => (
                  <blockquote
                    {...props}
                    className={cn(
                      "border-s-2 border-border ps-4 text-muted-foreground",
                      className,
                    )}
                  />
                ),
                table: ArticleTable,
                ArticleCallout,
              }}
            />
          </article>
          {meta.references.length > 0 && (
            <PageSection
              id={anchors.articleReferences}
              title={copy.referencesLabel}
            >
              <ul className="space-y-1">
                {meta.references.map((ref) => (
                  <li key={ref.href}>
                    <ReferenceLink {...ref} />
                  </li>
                ))}
              </ul>
            </PageSection>
          )}
          <PageSection id={anchors.articleLinks} title={copy.linksLabel}>
            <IndexLinks label={copy.linksLabel} items={[copy.back]} />
          </PageSection>
        </div>
        <aside
          aria-label="Article sidebar"
          className="min-w-0 space-y-7 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-auto"
          data-lenis-prevent-vertical=""
        >
          <ArticleTOC toc={toc} />
          <div className="border-t border-border pt-4">
            <p className="mb-2 text-sm font-semibold">{copy.relatedLabel}</p>
            <ul className="space-y-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <LinkHoverCard
                    href={`/writing/${item.slug}`}
                    previewTitle={item.title}
                    description={item.summary}
                    className="block rounded-md p-2 text-sm font-medium outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.title}
                    <span className="mt-1 block text-xs font-normal text-muted-foreground">
                      {item.readingTimeMinutes} min read
                    </span>
                  </LinkHoverCard>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </PageFrame>
  );
}
