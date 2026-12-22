import type { Metadata } from "next";
import { IndexLinks } from "@/components/site/index-links";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { generateStaticPageMetadata } from "@/config/metadata";
import { anchors } from "@/data/registry/anchors";
import {
  contactLinks,
  primaryContactLinks,
  supportLinks,
} from "@/data/registry/navigation-registry";
import { pageRegistry } from "@/data/registry/pages";

const page = pageRegistry.contact;
export const metadata: Metadata = generateStaticPageMetadata("/contact");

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
          items={primaryContactLinks.map((item) => ({
            title: item.label,
            href: item.href,
            description: item.description,
            external: true,
          }))}
        />
      </PageSection>
      {contactLinks.some(
        (item) =>
          !primaryContactLinks.some((primary) => primary.href === item.href),
      ) && (
        <PageSection
          id={anchors.otherContactChannels}
          title={page.otherChannelsLabel}
        >
          <IndexLinks
            label={page.otherChannelsLabel}
            items={contactLinks
              .filter(
                (item) =>
                  !primaryContactLinks.some(
                    (primary) => primary.href === item.href,
                  ),
              )
              .map((item) => ({
                title: item.label,
                href: item.href,
                description: item.description,
                external: true,
              }))}
          />
        </PageSection>
      )}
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
