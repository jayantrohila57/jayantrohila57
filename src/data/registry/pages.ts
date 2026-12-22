import { anchors } from "./anchors";
import { contactNav, mainNav, resumeFile, resumeNav } from "./navigation";
import { heroHeadline, longAbout, siteConfig } from "./site";

export const pageRegistry = {
  home: {
    headline: heroHeadline,
    navLabel: "Explore portfolio",
    actions: [
      { label: "Explore work", destination: mainNav[0] },
      { label: "Get in touch", destination: contactNav },
    ],
  },
  work: {
    nav: mainNav[0],
    eyebrow: "01 / Portfolio",
    description: "Explore selected projects and the decisions behind them.",
    sectionId: anchors.workIndex,
    sectionLabel: "Project index",
    listLabel: "Projects",
  },
  writing: {
    nav: mainNav[1],
    eyebrow: "02 / Notes",
    description: "Engineering notes on building for the web.",
    sectionId: anchors.writingIndex,
    sectionLabel: "Engineering writing",
    listLabel: "Articles",
  },
  about: {
    nav: mainNav[2],
    eyebrow: "03 / Profile",
    description: longAbout,
    listLabel: "About links",
    links: [resumeNav, contactNav],
  },
  elsewhere: {
    nav: mainNav[3],
    eyebrow: "The link directory",
    title: "Find me elsewhere.",
    description:
      "My public profiles, open-source projects, and posts, all in one place.",
    linkCountLabel: "Public links",
    categoryCountLabel: "Categories",
  },
  contact: {
    nav: contactNav,
    eyebrow: "Contact / Get in touch",
    description:
      "Get in touch about product engineering, open-source work, or a project.",
    listLabel: "Contact options",
    support: {
      id: anchors.support,
      title: "Support my work",
      listLabel: "Open-source funding",
    },
  },
  resume: {
    nav: resumeNav,
    eyebrow: "Profile / Résumé",
    description: siteConfig.author.jobTitle,
    download: { href: resumeFile.href, label: "Download résumé PDF" },
    experienceLabel: "Experience",
  },
  project: {
    eyebrow: "Work / Project",
    linksLabel: "Project links",
    repositoryLabel: "View source",
    demoLabel: "Open project",
    back: { href: mainNav[0].href, title: "All projects" },
    stackLabel: "Technology stack",
  },
  article: {
    eyebrow: "Writing",
    linksLabel: "Article navigation",
    back: { href: mainNav[1].href, title: "All writing" },
  },
} as const;

export const shellCopy = {
  copyrightNotice: "All rights reserved.",
  footerBio:
    "Product engineering, open source, and notes on building for the web.",
} as const;
