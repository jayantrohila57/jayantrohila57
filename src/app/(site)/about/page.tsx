import type { Metadata } from "next";
import { IndexLinks } from "@/components/site/index-links";
import { PageFrame } from "@/components/site/page-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { anchors } from "@/data/registry/anchors";
import { identityPageTitle } from "@/data/registry/identity";
import { pageRegistry } from "@/data/registry/pages";

const page = pageRegistry.about;
export const metadata: Metadata = { title: identityPageTitle(page.nav.label) };

export default function AboutPage() {
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.nav.label}
      description={page.description}
    >
      <SectionHeading
        id={anchors.aboutLinks}
        className="mb-2 text-lg font-semibold"
      >
        {page.listLabel}
      </SectionHeading>
      <IndexLinks
        label={page.listLabel}
        items={page.links.map((item) => ({
          title: item.label,
          href: item.href,
        }))}
      />
    </PageFrame>
  );
}
