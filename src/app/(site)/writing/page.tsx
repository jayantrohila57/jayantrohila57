import { BookOpen, NotebookPen, Tags } from "lucide-react";
import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/site/collection-browser";
import { IndexLinks } from "@/components/site/index-links";
import { PageFacts } from "@/components/site/page-facts";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { EngineeringPractices } from "@/components/site/profile-content";
import { WritingListItem } from "@/components/site/writing-list-item";
import { generateStaticPageMetadata } from "@/config/metadata";
import { anchors } from "@/data/registry/anchors";
import { pageRegistry } from "@/data/registry/pages";
import { getAllWorkProjects } from "@/data/registry/work";
import { getWritingPosts } from "@/data/registry/writing";

const page = pageRegistry.writing;
export const metadata: Metadata = generateStaticPageMetadata("/writing");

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
      <PageFacts
        items={[
          {
            label: "Articles",
            value: posts.filter((p) => p.format === "article").length,
            icon: BookOpen,
          },
          {
            label: "Learning notes",
            value: posts.filter((p) => p.format === "note").length,
            icon: NotebookPen,
          },
          {
            label: "Topics",
            value: new Set(posts.map((p) => p.category)).size,
            icon: Tags,
          },
        ]}
      />
      <PageSection id={anchors.writingPosts} title={page.postsLabel}>
        <CollectionBrowser
          label="Search articles"
          noun="articles"
          placeholder="Search titles, topics, or tags…"
          groupHeadings={false}
          groups={[
            {
              id: anchors.writingPosts,
              title: page.listLabel,
              items: posts
                .filter((post) => post.format === "article")
                .map((post) => ({
                  id: post.slug,
                  facet: post.category,
                  search: [
                    post.title,
                    post.summary,
                    post.category,
                    post.publishedAt,
                    ...post.tags,
                  ].join(" "),
                  content: <WritingListItem post={post} />,
                })),
            },
          ]}
        />
      </PageSection>
      <PageSection id={anchors.writingNotes} title={page.notesLabel}>
        <CollectionBrowser
          label="Search notes"
          noun="notes"
          placeholder="Search learning notes and milestones…"
          groupHeadings={false}
          groups={[
            {
              id: anchors.writingNotes,
              title: page.notesLabel,
              items: posts
                .filter((post) => post.format === "note")
                .map((post) => ({
                  id: post.slug,
                  facet: post.category,
                  search: [
                    post.title,
                    post.summary,
                    post.category,
                    post.publishedAt,
                    ...post.tags,
                  ].join(" "),
                  content: <WritingListItem post={post} />,
                })),
            },
          ]}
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
