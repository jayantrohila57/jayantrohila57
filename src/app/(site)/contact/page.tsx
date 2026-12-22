import type { Metadata } from "next";
import { IndexLinks } from "@/components/site/index-links";
import { PageFrame } from "@/components/site/page-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { anchors } from "@/data/registry/anchors";
import { identityPageTitle } from "@/data/registry/identity";
import {
  contactLinks,
  supportLinks,
} from "@/data/registry/navigation-registry";
import { pageRegistry } from "@/data/registry/pages";

const page = pageRegistry.contact;
export const metadata: Metadata = { title: identityPageTitle(page.nav.label) };

export default function ContactPage() {
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.nav.label}
      description={page.description}
    >
      <SectionHeading
        id={anchors.contactOptions}
        className="mb-2 text-lg font-semibold"
      >
        {page.listLabel}
      </SectionHeading>
      <IndexLinks
        label={page.listLabel}
        items={contactLinks.map((item) => ({
          title: item.label,
          href: item.href,
          external: true,
        }))}
      />
      {supportLinks.length > 0 && (
        <section
          aria-labelledby={page.support.id}
          className="mt-8 max-w-3xl border-t border-border pt-5"
        >
          <SectionHeading
            id={page.support.id}
            className="text-xl font-semibold tracking-tight"
          >
            {page.support.title}
          </SectionHeading>
          <IndexLinks
            label={page.support.listLabel}
            items={supportLinks.map((item) => ({
              title: item.label,
              href: item.href,
              description: item.description,
              external: true,
            }))}
          />
        </section>
      )}
    </PageFrame>
  );
}
