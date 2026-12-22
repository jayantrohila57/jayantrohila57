import type { StructuredData } from "fumadocs-core/mdx-plugins/remark-structure";
import {
  getWritingPage,
  getWritingPages,
  slugFromDoc,
} from "@/data/registry/source";

export type WritingPostMeta = {
  slug: string;
  title: string;
  publishedAt: string;
  updatedAt?: string;
  summary: string;
  tags: string[];
  category: string;
  format: "article" | "note";
  references: readonly { label: string; href: string; description?: string }[];
  readingTimeMinutes: number;
};

function textFromStructuredData(data: StructuredData): string {
  const fromContents = data.contents.map((block) => block.content).join(" ");
  const fromHeadings = data.headings.map((h) => h.content).join(" ");
  return `${fromContents} ${fromHeadings}`;
}

function estimateReadingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function getWritingPosts(): WritingPostMeta[] {
  return getWritingPages()
    .map((doc) => {
      const slug = slugFromDoc(doc);
      const bodyText = textFromStructuredData(doc.structuredData);
      return {
        slug,
        title: doc.title,
        publishedAt: doc.date,
        updatedAt: doc.updated,
        summary: doc.summary,
        tags: doc.tags ?? [],
        category: doc.category,
        format: doc.format,
        references: doc.references ?? [],
        readingTimeMinutes: estimateReadingMinutes(bodyText),
      };
    })
    .sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt) ||
        a.title.localeCompare(b.title),
    );
}

export function getWritingPost(slug: string) {
  const page = getWritingPage(slug);
  if (!page) return undefined;
  const meta = getWritingPosts().find((p) => p.slug === slug);
  return meta ? { doc: page, meta } : undefined;
}

export function getRelatedWriting(current: WritingPostMeta, limit = 3) {
  return getWritingPosts()
    .filter((post) => post.slug !== current.slug)
    .map((post) => ({
      post,
      score:
        post.tags.filter((tag) => current.tags.includes(tag)).length * 2 +
        Number(post.category === current.category),
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.post.publishedAt.localeCompare(a.post.publishedAt),
    )
    .slice(0, limit)
    .map(({ post }) => post);
}
