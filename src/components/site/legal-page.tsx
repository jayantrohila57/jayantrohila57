import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { legalPages } from "@/data/registry/legal";

export function LegalPage({ kind }: { kind: "terms" | "privacy" }) {
  const page = legalPages[kind];
  return (
    <PageFrame
      path={page.nav.href}
      title={page.nav.label}
      eyebrow={page.eyebrow}
      description={page.description}
    >
      {page.sections.map((section) => (
        <PageSection key={section.id} id={section.id} title={section.title}>
          <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </PageSection>
      ))}
    </PageFrame>
  );
}
