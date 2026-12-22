import type { Metadata } from "next";
import { IndexLinks } from "@/components/site/index-links";
import { JsonLd } from "@/components/site/json-ld";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { TechnicalIllustration } from "@/components/site/technical-illustration";
import { Frame, FramePanel } from "@/components/ui/frame";
import { generateStaticPageMetadata } from "@/config/metadata";
import { anchors } from "@/data/registry/anchors";
import { pageRegistry } from "@/data/registry/pages";
import { profilePageStructuredData } from "@/lib/structured-data";

const page = pageRegistry.about;
export const metadata: Metadata = generateStaticPageMetadata("/about");

export default function AboutPage() {
  return (
    <PageFrame
      path={page.nav.href}
      eyebrow={page.eyebrow}
      title={page.nav.label}
      description={page.description}
      illustration={page.illustration}
    >
      <JsonLd data={profilePageStructuredData()} />
      <PageSection id={anchors.aboutStrengths} title={page.strengthsLabel}>
        <Frame
          data-mobile-about-frame=""
          className="border border-border p-1.5"
        >
          <ul className="grid gap-1.5 sm:grid-cols-3">
            {page.strengths.map((strength, index) => (
              <li key={strength} className="min-w-0">
                <FramePanel className="site-link-tile about-strength flex h-full flex-col p-5 sm:p-6">
                  <span className="font-mono text-xs text-info-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="about-strength-art mx-auto my-4 w-full max-w-56">
                    <TechnicalIllustration
                      kind={
                        index === 0
                          ? "frontend"
                          : index === 1
                            ? "backend"
                            : "testing"
                      }
                    />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight">
                    {page.strengthTitles[index]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {strength}
                  </p>
                </FramePanel>
              </li>
            ))}
          </ul>
        </Frame>
      </PageSection>
      <PageSection id={anchors.aboutLinks} title={page.listLabel}>
        <IndexLinks
          label={page.listLabel}
          items={page.links.map((item) => ({
            title: item.label,
            href: item.href,
            description: item.description,
          }))}
        />
      </PageSection>
    </PageFrame>
  );
}
