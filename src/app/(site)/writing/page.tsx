import type { Metadata } from "next";
import { IndexLinks } from "@/components/site/index-links";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { identityPageTitle } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";
import { getWritingPosts } from "@/data/registry/writing";

const page = pageRegistry.writing;
export const metadata: Metadata = { title: identityPageTitle(page.nav.label) };

export default function WritingPage() {
  const posts = getWritingPosts();
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.nav.label}
      description={page.description}
      illustration={page.illustration}
    >
      <PageSection id={page.sectionId} title={page.sectionLabel}>
        <IndexLinks
          label={page.listLabel}
          items={posts.map((post) => ({
            title: post.title,
            description: post.summary,
            href: `/writing/${post.slug}`,
            meta: `${post.readingTimeMinutes} min read`,
          }))}
        />
      </PageSection>
    </PageFrame>
  );
}
