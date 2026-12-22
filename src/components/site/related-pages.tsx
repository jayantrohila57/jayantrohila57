import {
  ArrowRight,
  BriefcaseBusiness,
  FolderCode,
  GraduationCap,
  type LucideIcon,
  Newspaper,
} from "lucide-react";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageSection } from "@/components/site/page-section";
import { anchors } from "@/data/registry/anchors";
import {
  educationNav,
  experienceNav,
  mainNav,
  type NavItem,
  resumeNav,
} from "@/data/registry/navigation";
import { relatedPagesLabel } from "@/data/registry/pages";

const icons: Readonly<Record<string, LucideIcon>> = {
  [educationNav.href]: GraduationCap,
  [experienceNav.href]: BriefcaseBusiness,
  [mainNav[0].href]: FolderCode,
  [resumeNav.href]: Newspaper,
};

export function RelatedPages({ items }: { items: readonly NavItem[] }) {
  if (!items.length) return null;

  return (
    <PageSection id={anchors.relatedPages} title={relatedPagesLabel}>
      <nav aria-label={relatedPagesLabel} className="max-w-3xl">
        <ul className="divide-y divide-border">
          {items.map(({ label, href, description }) => {
            const Icon = icons[href];
            return (
              <li key={href}>
                <LinkHoverCard
                  href={href}
                  previewTitle={label}
                  description={description}
                  className="group flex min-h-15 items-center gap-3 rounded-md px-2 py-2.5 outline-none transition-colors hover:bg-muted/55 focus-visible:ring-2 focus-visible:ring-ring sm:px-3 motion-reduce:transition-none"
                >
                  {Icon && (
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground group-hover:text-foreground"
                    >
                      <Icon className="size-4" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                      {description}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground"
                  />
                </LinkHoverCard>
              </li>
            );
          })}
        </ul>
      </nav>
    </PageSection>
  );
}
