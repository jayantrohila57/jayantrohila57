import type { Metadata } from "next";
import { IndexLinks } from "@/components/site/index-links";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { EngineeringPractices } from "@/components/site/profile-content";
import { anchors } from "@/data/registry/anchors";
import { identityPageTitle } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";
import { getAllWorkProjects } from "@/data/registry/work";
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
      <PageSection id={anchors.writingPosts} title={page.postsLabel}>
        <IndexLinks
          label={page.listLabel}
          items={posts
            .filter((post) => post.format === "article")
            .map((post) => ({
              title: post.title,
              description: post.summary,
              href: `/writing/${post.slug}`,
              meta: `${post.readingTimeMinutes} min read`,
            }))}
        />
      </PageSection>
      <PageSection id={anchors.writingNotes} title={page.notesLabel}>
        <IndexLinks
          label={page.notesLabel}
          items={posts
            .filter((post) => post.format === "note")
            .map((post) => ({
              title: post.title,
              description: post.summary,
              href: `/writing/${post.slug}`,
              meta: post.publishedAt,
            }))}
        />
      </PageSection>
      <PageSection id="release-updates" title={page.updates.label}>
        <IndexLinks
          label={page.updates.label}
          items={[
            {
              title: page.updates.label,
              href: page.updates.href,
              description: page.updates.description,
            },
          ]}
        />
      </PageSection>
      <PageSection id={page.sectionId} title={page.sectionLabel}>
        <EngineeringPractices />
      </PageSection>
      <PageSection
        id={anchors.writingCaseStudies}
        title={page.caseStudiesLabel}
      >
        <IndexLinks
          label={page.caseStudiesLabel}
          items={getAllWorkProjects()
            .filter(
              (project) =>
                project.featured || project.slug === "stats-on-spotify",
            )
            .map((project) => ({
              title: project.title,
              href: `/work/${project.slug}`,
              description: project.summary,
            }))}
        />
      </PageSection>
    </PageFrame>
  );
}
