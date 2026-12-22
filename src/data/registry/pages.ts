import { anchors } from "./anchors";
import {
  contactNav,
  educationNav,
  experienceNav,
  mainNav,
  profileNav,
  resumeFile,
  resumeNav,
} from "./navigation";

import { heroHeadline, longAbout, siteConfig } from "./site";

const projectsNav = mainNav[0];

export const pageRegistry = {
  home: {
    headline: heroHeadline,
    navLabel: "Explore portfolio",
    featuredTitle: "Selected projects",
    links: [...mainNav, ...profileNav],
    featuredDescription:
      "Public projects, side experiments, and the decisions behind them.",
    actions: [
      { label: "Explore projects", destination: projectsNav },
      { label: "Get in touch", destination: contactNav },
    ],
  },
  work: {
    illustration: "projects",
    nav: projectsNav,
    related: [experienceNav, educationNav],
    eyebrow: "01 / Portfolio",
    description: "Explore selected projects and the decisions behind them.",
    sectionId: anchors.workIndex,
    sectionLabel: "Project index",
    listLabel: "Projects",
    groups: [
      { id: "product-projects", title: "Product projects", category: null },
      {
        id: "developer-tooling",
        title: "Developer tooling",
        category: "Developer tooling",
      },
      {
        id: "infrastructure-labs",
        title: "Infrastructure labs",
        category: "Infrastructure labs",
      },
    ],
  },
  writing: {
    illustration: "writing",
    nav: mainNav[1],
    eyebrow: "02 / Notes",
    description: "Engineering notes on building for the web.",
    sectionId: anchors.writingIndex,
    sectionLabel: "Engineering writing",
    listLabel: "Articles",
  },
  about: {
    illustration: "about",
    nav: mainNav[2],
    eyebrow: "03 / Profile",
    description: longAbout,
    listLabel: "Explore my background",
    links: [experienceNav, educationNav, projectsNav, resumeNav, contactNav],
  },
  experience: {
    illustration: "experience",
    nav: experienceNav,
    eyebrow: "Profile / Career",
    description: "My professional roles and what I worked on in each one.",
    sectionLabel: "Career history",
    related: [projectsNav, educationNav, resumeNav],
  },
  education: {
    illustration: "education",
    nav: educationNav,
    eyebrow: "Profile / Education",
    description:
      "From a computer science diploma to a B.Tech, alongside hands-on study in web design.",
    degreesLabel: "Degrees & diploma",
    academicLabel: "Academic path",
    independentLabel: "Courses & skill badges",
    certificateAction: "View original",
    credentialTypeLabels: {
      "completion-badge": "Completion badge",
      "skill-badge": "Skill badge",
      certification: "Certification",
    },
    issuedLabel: "Issued",
    credentialArtworkLabel: "Credential preview",
    credentialPreviewNote:
      "Portfolio previews. Open a credential to see the original from its issuer.",
    institutionLinkLabels: {
      website: "College website",
      listing: "University listing",
    },
    credentialsLabel: "Certifications",
    related: [experienceNav, projectsNav, resumeNav],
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
    illustration: "contact",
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
    illustration: "resume",
    nav: resumeNav,
    eyebrow: "Profile / Résumé",
    description: siteConfig.author.jobTitle,
    download: { href: resumeFile.href, label: "Download résumé PDF" },
    related: [experienceNav, educationNav, projectsNav],
    skillsLabel: "Technical skills",
  },
  project: {
    eyebrow: "Portfolio / Project",
    linksLabel: "Project links",
    repositoryLabel: "View source",
    demoLabel: "Open project",
    back: { href: mainNav[0].href, title: "All projects" },
    stackLabel: "Technology stack",
    factsLabel: "At a glance",
  },
  article: {
    eyebrow: "Writing",
    linksLabel: "Article navigation",
    back: { href: mainNav[1].href, title: "All writing" },
  },
} as const;

export const relatedPagesLabel = "Keep exploring";

export const shellCopy = {
  copyrightNotice: "All rights reserved.",
  footerBio:
    "Product engineering, open source, and notes on building for the web.",
} as const;
