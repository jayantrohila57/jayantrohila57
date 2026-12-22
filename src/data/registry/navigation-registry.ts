import { linkCategories } from "@/data/registry/link-categories";
import {
  contactNav,
  homeNav,
  mainNav,
  type NavItem,
  profileNav,
  resumeFile,
  resumeNav,
} from "@/data/registry/navigation";
import { publicLinks } from "@/data/registry/public-links";
import { siteConfig } from "@/data/registry/site";
import { getAllWorkProjects } from "@/data/registry/work";
import { getWritingPosts } from "@/data/registry/writing";

export const directoryCategories: NavItem[] = linkCategories.map(
  (category) => ({
    href: `/elsewhere#${category.id}`,
    label: category.title,
    description: category.subtitle,
    parent: "/elsewhere",
    kind: "section",
  }),
);

const publicEntries: NavItem[] = publicLinks.map((link) => ({
  label: link.title,
  href: link.href,
  description: link.detail,
  kind: "external",
  category: link.category,
  subcategory: link.subcategory,
  parent: `/elsewhere#${link.category}`,
}));

export const projectsNav: NavItem[] = getAllWorkProjects().map((project) => ({
  label: project.title,
  href: `/work/${project.slug}`,
  description: project.summary,
  keywords: project.stack,
  kind: "page",
  parent: "/work",
}));

export const postsNav: NavItem[] = getWritingPosts().map((post) => ({
  label: post.title,
  href: `/writing/${post.slug}`,
  description: post.summary,
  keywords: post.tags,
  kind: "page",
  parent: "/writing",
}));

const emailNav: NavItem = {
  label: "Send an email",
  href: `mailto:${siteConfig.contact.email}`,
  description: "Open your email app to contact Jayant",
  kind: "action",
  parent: "/contact",
};

export const navigationRegistry: readonly NavItem[] = [
  homeNav,
  ...mainNav,
  ...profileNav,
  resumeNav,
  contactNav,
  resumeFile,
  ...projectsNav,
  ...postsNav,
  ...directoryCategories,
  ...publicEntries,
  emailNav,
];

const byHref = new Map(navigationRegistry.map((item) => [item.href, item]));
export function getNavItem(href: string) {
  return byHref.get(href);
}

const footerGroups = [
  {
    id: "portfolio",
    label: "Portfolio",
    overview: homeNav,
    sections: [
      {
        id: "site-pages",
        label: "Site pages",
        links: mainNav.filter((entry) => entry.href !== "/elsewhere"),
      },
      {
        id: "background",
        label: "Background",
        links: profileNav,
      },
      {
        id: "contact-resume",
        label: "Contact & résumé",
        links: [contactNav, resumeNav, resumeFile, emailNav],
      },
      { id: "case-studies", label: "Case studies", links: projectsNav },
    ],
  },
  ...linkCategories.flatMap((category) => {
    const overview = getNavItem(`/elsewhere#${category.id}`);
    if (!overview) return [];
    return [
      {
        id: category.id,
        label: overview.label,
        overview,
        sections: [
          ...(category.id === "writing"
            ? [{ id: "on-this-site", label: "On this site", links: postsNav }]
            : []),
          ...category.subcategories.map(([id, label]) => ({
            id,
            label,
            links: publicEntries.filter(
              (item) =>
                item.category === category.id && item.subcategory === id,
            ),
          })),
        ].filter((section) => section.links.length),
      },
    ];
  }),
];
export const footerZones = [
  {
    id: "explore",
    label: "Explore the site",
    groups: ["portfolio", "writing"],
  },
  {
    id: "profiles",
    label: "Find me online",
    groups: ["professional", "social", "support"],
  },
  {
    id: "builds",
    label: "Projects & development",
    groups: ["open-source", "activity"],
  },
].map((zone) => ({
  id: zone.id,
  label: zone.label,
  groups: footerGroups.filter((group) => zone.groups.includes(group.id)),
}));
export const directoryNav = getNavItem("/elsewhere");
export const headerGroups = mainNav.map((item) => ({
  item,
  links: [
    ...navigationRegistry.filter(
      (entry) =>
        entry.parent === item.href &&
        (entry.kind === "page" || entry.kind === "section"),
    ),
    ...(item.href === "/about" ? [resumeNav, contactNav] : []),
  ],
}));
export const contactLinks = [
  emailNav,
  getNavItem(siteConfig.social.linkedin),
].filter((item): item is NavItem => Boolean(item));
export const publicDirectory = publicEntries;
export const supportLinks = publicEntries.filter(
  (item) => item.category === "support",
);
