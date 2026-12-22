import {
  ArrowUpRight,
  Box,
  Camera,
  Footprints,
  Gamepad2,
  Guitar,
  Headphones,
  Monitor,
  Smartphone,
  Sprout,
  Tablet,
  Terminal,
  Video,
} from "lucide-react";
import type { Metadata } from "next";
import { LinkBrandMark } from "@/components/site/brand-mark";
import { LinkHoverCard } from "@/components/site/link-hover-card";
import { PageFrame } from "@/components/site/page-frame";
import { PageSection } from "@/components/site/page-section";
import { generateStaticPageMetadata } from "@/config/metadata";
import {
  type PersonalItem,
  personalPage,
  personalProfileLinks,
} from "@/data/registry/personal";

const icons = {
  music: Headphones,
  guitar: Guitar,
  game: Gamepad2,
  cube: Box,
  image: Camera,
  video: Video,
  plant: Sprout,
  walk: Footprints,
  desktop: Monitor,
  terminal: Terminal,
  tablet: Tablet,
  phone: Smartphone,
  controller: Gamepad2,
};

export const metadata: Metadata = generateStaticPageMetadata("/personal");

function InterestRow({ item }: { item: PersonalItem }) {
  const Icon = icons[item.icon];
  const links = [
    ...personalProfileLinks(item.profiles ?? []),
    ...(item.href
      ? [
          {
            title: "Explore project",
            href: item.href,
            description: item.description,
          },
        ]
      : []),
  ];
  return (
    <li className="site-link-tile flex min-w-0 items-start gap-2.5 p-2.5 sm:gap-4 sm:p-5 last:nth-[odd]:sm:col-span-2">
      <span className="site-tile-icon">
        <Icon aria-hidden className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-sm">{item.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>
        {links.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {links.map((link) => (
              <LinkHoverCard
                key={link.href}
                href={link.href}
                previewTitle={link.title}
                description={link.description}
                className="inline-flex min-h-11 sm:min-h-6 items-center gap-1.5 rounded-sm text-xs font-medium hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none pointer-coarse:min-h-11"
              >
                <LinkBrandMark href={link.href} className="size-3.5" />
                {link.title}
                <ArrowUpRight
                  aria-hidden
                  className="size-3 text-muted-foreground"
                />
              </LinkHoverCard>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

export default function PersonalPage() {
  return (
    <PageFrame
      outline={personalPage.sections.map(({ id, title }) => ({ id, title }))}
      path={personalPage.nav.href}
      title={personalPage.nav.label}
      eyebrow={personalPage.eyebrow}
      description={personalPage.description}
      illustration="personal"
    >
      {personalPage.sections.map((section) => (
        <PageSection key={section.id} id={section.id} title={section.title}>
          <ul
            data-personal-list=""
            className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 [&>li]:bg-background"
          >
            {section.items.map((item) => (
              <InterestRow key={item.title} item={item} />
            ))}
          </ul>
        </PageSection>
      ))}
    </PageFrame>
  );
}
