import { anchors } from "@/data/registry/anchors";
import { legalLinks, rssNav } from "@/data/registry/legal";
import { directoryLinkCategories } from "@/data/registry/link-categories";
import {
  contactNav,
  directContactNav,
  homeNav,
  mainNav,
  type NavItem,
  openSourceNav,
  profileNav,
  resumeFile,
  resumeNav,
  skillsNav,
  updatesNav,
} from "@/data/registry/navigation";
import { pageRegistry } from "@/data/registry/pages";
import { personalNav } from "@/data/registry/personal";
import { publicLinks } from "@/data/registry/public-links";
import { repositoryActionLinks } from "@/data/registry/repository-data";
import { getAllWorkProjects } from "@/data/registry/work";
import { getWritingPosts } from "@/data/registry/writing";

export const directoryCategories: NavItem[] = directoryLinkCategories.map(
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
  parent:
    link.category === "activity"
      ? link.subcategory === "releases"
        ? "/updates"
        : "/open-source#merged-contributions"
      : `/elsewhere#${link.category}`,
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

export const navigationRegistry: readonly NavItem[] = [
  homeNav,
  ...mainNav,
  ...profileNav,
  personalNav,
  skillsNav,
  updatesNav,
  openSourceNav,
  resumeNav,
  contactNav,
  resumeFile,
  ...legalLinks,
  rssNav,
  ...projectsNav,
  ...postsNav,
  ...directoryCategories,
  ...publicEntries,
  ...repositoryActionLinks,
  ...directContactNav,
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
        links: [
          ...mainNav.filter((entry) => entry.href !== "/elsewhere"),
          updatesNav,
        ],
      },
      {
        id: "background",
        label: "Background",
        links: [...profileNav, skillsNav, personalNav],
      },
      {
        id: "contact-resume",
        label: "Contact & résumé",
        links: [contactNav, resumeNav, resumeFile],
      },
      { id: "case-studies", label: "Case studies", links: projectsNav },
    ],
  },
  ...directoryLinkCategories.flatMap((category) => {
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
const footerColumnOrder: Readonly<
  Record<string, readonly (readonly string[])[]>
> = {
  portfolio: [
    ["site-pages", "background"],
    ["contact-resume", "case-studies"],
  ],
  writing: [["on-this-site", "writing-profiles"], ["published-posts"]],
  social: [
    ["social-profiles", "communities"],
    ["media", "video"],
  ],
};

function withFooterColumns(group: (typeof footerGroups)[number]) {
  const order = footerColumnOrder[group.id];
  if (!order) return { ...group, columns: [group.sections] };
  const used = new Set(order.flat());
  const columns = order.map((ids) =>
    ids.flatMap((id) => group.sections.filter((section) => section.id === id)),
  );
  columns[0].push(...group.sections.filter((section) => !used.has(section.id)));
  return { ...group, columns: columns.filter((column) => column.length > 0) };
}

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
].map((zone) => ({
  id: zone.id,
  label: zone.label,
  groups: footerGroups
    .filter((group) => zone.groups.includes(group.id))
    .map(withFooterColumns),
}));
export const directoryNav = getNavItem("/elsewhere");
type HeaderColumn = { label: string; links: NavItem[] };

export type HeaderGroup = {
  item: NavItem;
  links: NavItem[];
  columns: HeaderColumn[];
};

function pageSectionLink(
  parent: NavItem,
  id: string,
  label: string,
  description: string,
): NavItem {
  return {
    href: `${parent.href}#${id}`,
    label,
    description,
    parent: parent.href,
    kind: "section",
  };
}

const workProjects = getAllWorkProjects();
const [workPage, writingPage, aboutPage, directoryPage] = mainNav;
const workOverview = pageSectionLink(
  homeNav,
  anchors.homeEngineering,
  "Work",
  "Professional work and engineering approach",
);
const headerColumns: Record<string, HeaderColumn[]> = {
  [workOverview.href]: [
    {
      label: "Professional work",
      links: [
        ...profileNav,
        resumeNav,
        pageSectionLink(
          homeNav,
          anchors.homeExperience,
          pageRegistry.home.experienceTitle,
          "Current and previous professional roles",
        ),
      ],
    },
    {
      label: "Engineering approach",
      links: [
        pageSectionLink(
          writingPage,
          anchors.writingIndex,
          pageRegistry.writing.sectionLabel,
          "UI, typed APIs, and delivery practices",
        ),
        pageSectionLink(
          homeNav,
          anchors.homeTools,
          pageRegistry.home.toolsTitle,
          "Technology and development tools",
        ),
        pageSectionLink(
          resumeNav,
          anchors.resumeSkills,
          pageRegistry.resume.skillsLabel,
          "Technical expertise",
        ),
      ],
    },
    {
      label: "Public work",
      links: [
        workPage,
        openSourceNav,
        pageSectionLink(
          writingPage,
          anchors.writingCaseStudies,
          pageRegistry.writing.caseStudiesLabel,
          "Detailed project write-ups",
        ),
        pageSectionLink(
          homeNav,
          anchors.homeLab,
          pageRegistry.home.labTitle,
          "Experiments and developer labs",
        ),
      ],
    },
  ],
  [workPage.href]: pageRegistry.work.groups.map((group) => ({
    label: group.title,
    links: projectsNav.filter((link) => {
      const project = workProjects.find(
        (entry) => link.href === `/work/${entry.slug}`,
      );
      if (!project) return false;
      return group.category
        ? project.categories.includes(group.category)
        : !pageRegistry.work.groups.some(
            ({ category }) => category && project.categories.includes(category),
          );
    }),
  })),
  [writingPage.href]: [
    { label: "Latest on the site", links: postsNav.slice(0, 5) },
    {
      label: "Explore writing",
      links: [
        updatesNav,
        pageSectionLink(
          writingPage,
          anchors.writingNotes,
          pageRegistry.writing.notesLabel,
          "Learning and public milestones",
        ),
        pageSectionLink(
          writingPage,
          anchors.writingCaseStudies,
          pageRegistry.writing.caseStudiesLabel,
          "Detailed project write-ups",
        ),
        pageSectionLink(
          writingPage,
          anchors.writingIndex,
          pageRegistry.writing.sectionLabel,
          "Engineering practices and approach",
        ),
        pageSectionLink(
          writingPage,
          anchors.writingPosts,
          pageRegistry.writing.postsLabel,
          "Browse the article index",
        ),
      ],
    },
    {
      label: "Other platforms",
      links: publicEntries
        .filter(
          (entry) =>
            entry.category === "writing" &&
            entry.subcategory === "writing-profiles",
        )
        .slice(0, 3),
    },
  ],
  [aboutPage.href]: [
    {
      label: "Background",
      links: [...profileNav, skillsNav, personalNav, resumeNav],
    },
    {
      label: "Profile",
      links: [
        pageSectionLink(
          aboutPage,
          anchors.aboutStrengths,
          pageRegistry.about.strengthsLabel,
          "Professional strengths",
        ),
        pageSectionLink(
          homeNav,
          anchors.homeTools,
          pageRegistry.home.toolsTitle,
          "Technology and development tools",
        ),
      ],
    },
    { label: "Connect", links: [contactNav, ...directContactNav] },
  ],
  [directoryPage.href]: directoryLinkCategories.map((category) => ({
    label: category.title,
    links: [
      ...directoryCategories
        .filter((entry) => entry.href === `/elsewhere#${category.id}`)
        .map((entry) => ({
          ...entry,
          label: "Browse all",
          description: category.title,
        })),
      ...category.subcategories
        .flatMap(([subcategory]) =>
          publicEntries.filter(
            (entry) =>
              entry.category === category.id &&
              entry.subcategory === subcategory,
          ),
        )
        .slice(0, 5),
    ],
  })),
};

const headerNav = [
  workOverview,
  workPage,
  writingPage,
  aboutPage,
  directoryPage,
] as const;
export const headerGroups: HeaderGroup[] = headerNav.map((item) => ({
  item,
  links: [
    ...navigationRegistry.filter(
      (entry) =>
        entry.parent === item.href &&
        (entry.kind === "page" || entry.kind === "section"),
    ),
    ...(item.href === "/about" ? [resumeNav, contactNav] : []),
    ...(item.href === workOverview.href
      ? headerColumns[item.href].flatMap((column) => column.links)
      : []),
  ],
  columns: (headerColumns[item.href] ?? []).filter(
    (column) => column.links.length > 0,
  ),
}));
export const primaryContactLinks: readonly NavItem[] = [
  ...directContactNav,
  ...publicEntries.filter((entry) => entry.label === "LinkedIn"),
];
export const contactLinks: readonly NavItem[] = [
  ...primaryContactLinks,
  ...["Telegram", "Instagram", "X / Twitter", "GitHub"].flatMap((label) =>
    publicEntries.filter((entry) => entry.label === label),
  ),
];
export const publicDirectory = publicEntries.filter(
  (entry) => entry.category !== "activity",
);
export const supportLinks = publicEntries.filter(
  (item) => item.category === "support",
);
