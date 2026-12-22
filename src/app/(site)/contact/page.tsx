import type { Metadata } from "next";
import { IndexLinks } from "@/components/site/index-links";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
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
      illustration={page.illustration}
    >
      <PageSection id={anchors.contactOptions} title={page.listLabel}>
        <p className="mb-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {page.contactNote}
        </p>
        <IndexLinks
          label={page.listLabel}
          items={contactLinks.map((item) => ({
            title: item.label,
            href: item.href,
            description: item.description,
            external: true,
          }))}
        />
      </PageSection>
      {supportLinks.length > 0 && (
        <PageSection id={page.support.id} title={page.support.title}>
          <IndexLinks
            label={page.support.listLabel}
            items={supportLinks.map((item) => ({
              title: item.label,
              href: item.href,
              description: item.description,
              external: true,
            }))}
          />
        </PageSection>
      )}
    </PageFrame>
  );
}
