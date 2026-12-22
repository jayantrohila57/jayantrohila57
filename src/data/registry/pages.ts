import { anchors } from "./anchors";
import { publicIdentity } from "./identity";
import {
  contactNav,
  educationNav,
  emailNav,
  experienceNav,
  mainNav,
  openSourceNav,
  resumeFile,
  resumeNav,
  skillsNav,
  updatesNav,
} from "./navigation";
import { personalNav } from "./personal";

import {
  heroHeadline,
  heroSupportingLine,
  longAbout,
  siteConfig,
} from "./site";

const projectsNav = mainNav[0];

export const pageRegistry = {
  home: {
    headline: heroHeadline,
    supportingLine: heroSupportingLine,
    servicesTitle: "What I can help you build",
    servicesDescription:
      "Practical engineering for new products, complex interfaces, and AI features.",
    portfolioProof: {
      projects: "public projects",
      writing: "engineering articles",
    },
    viewAllProjects: "View all projects",
    engineeringTitle: "How we work together",
    workflowCta: {
      eyebrow: "Flexible collaboration",
      title: "Your workflow. My engineering.",
      description:
        "Already have a process that works for your team? I can adapt to your tools, delivery cadence and review process. Let’s find an approach that works for you.",
      primary: { label: "Discuss your workflow", destination: contactNav },
      secondary: { label: "Send an email", destination: emailNav },
    },
    toolsTitle: "My engineering stack",
    toolsDescription:
      "A reference architecture showing how I connect product interfaces, APIs, data and AI, then build, test and monitor the system.",
    allSkillsLabel: "Explore all skills",
    labTitle: "Experiments and labs",
    navLabel: "More about my work",
    explore: {
      intro:
        "Get to know how I think, what I build in public, and the experience behind my work.",
      latestLabel: "Recent writing",
      repositoriesLabel: "Selected repositories",
      articlesLabel: "engineering articles",
      repoCountLabel: "public repositories",
      seeWriting: "Explore all writing",
      seeRepositories: "Explore open source",
      backgroundLabel: "Get to know me",
      writingDescription:
        "Practical notes on architecture, product engineering, and lessons learned while building real applications.",
      openSourceDescription:
        "Explore the code, developer tools, and experiments I share with the community.",
    },
    featuredTitle: "Selected projects",
    links: [
      mainNav[1],
      experienceNav,
      skillsNav,
      resumeNav,
      openSourceNav,
      mainNav[2],
    ],
    featuredDescription:
      "A few real products and systems I’ve built, with the decisions and implementation behind them.",
    actions: [
      { label: "Discuss a project", destination: contactNav },
      {
        label: "View work",
        destination: { ...projectsNav, href: `/#${anchors.homeWork}` },
      },
      {
        label: "Follow on GitHub",
        destination: {
          label: "GitHub",
          href: publicIdentity.social.github,
          description: "Follow my public work on GitHub",
        },
      },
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
      {
        id: "creative-experiments",
        title: "Creative experiments",
        category: "Creative experiments",
      },
    ],
  },
  writing: {
    illustration: "writing",
    nav: mainNav[1],
    eyebrow: "02 / Notes",
    description: "Engineering notes on building for the web.",
    sectionId: anchors.writingIndex,
    sectionLabel: "How I build",
    caseStudiesLabel: "Case studies",
    postsLabel: "Articles & engineering notes",
    notesLabel: "Learning & milestones",
    updates: updatesNav,
    listLabel: "Articles",
  },
  about: {
    illustration: "about",
    nav: mainNav[2],
    eyebrow: "03 / Profile",
    description: longAbout,
    listLabel: "Explore my background",
    strengthsLabel: "What I bring",
    strengths: [
      "Building React and Next.js interfaces for workflows with lots of data and state.",
      "Connecting product UI to typed APIs and PostgreSQL-backed systems.",
      "Owning implementation from reusable components to testing and delivery.",
    ],
    strengthTitles: [
      "Product interfaces",
      "Typed full-stack systems",
      "Quality & delivery",
    ],
    links: [
      experienceNav,
      educationNav,
      personalNav,
      skillsNav,
      projectsNav,
      resumeNav,
      contactNav,
    ],
  },
  experience: {
    illustration: "experience",
    nav: experienceNav,
    eyebrow: "Profile / Career",
    description: "My professional roles and what I worked on in each one.",
    sectionLabel: "Career history",
    currentLabel: "Current role",
    websiteLabel: "Company website",
    stackLabel: "Tech stack",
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
    otherChannelsLabel: "Other places to connect",
    contactNote:
      "Reach me by email, phone, WhatsApp, or my public profiles. For product engineering and project inquiries, a link to the team, repo, or problem is helpful context.",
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
    related: [experienceNav, educationNav, skillsNav, projectsNav],
    skillsLabel: "Technical skills",
    summaryLabel: "Professional summary",
    projectsLabel: "Selected projects",
  },
  openSource: {
    nav: openSourceNav,
    eyebrow: "Projects / Public source",
    description:
      "Explore my public GitHub repositories, licensing information and release activity. Repository metadata is a dated snapshot, not a live counter.",
    sectionTitle: "Public repositories",
    releasesTitle: "Published packages and extensions",
    communityTitle: "Community contributions",
    contributionsTitle: "Merged contributions",
    contributionsDescription:
      "Source-linked changes from my public repository history. Routine synchronization merges and excluded entries are omitted from the curated list.",
    snapshotLabel: "GitHub snapshot",
    listedLabel: "Published license",
    unlistedLabel: "License not identified",
  },
  updates: {
    nav: updatesNav,
    eyebrow: "Writing / Changelog",
    description:
      "A dated record of publicly released work, with links to the original release notes.",
    sectionTitle: "Release timeline",
  },
  project: {
    eyebrow: "Portfolio / Project",
    linksLabel: "Project links",
    repositoryLabel: "View source",
    demoLabel: "Open project",
    back: { href: mainNav[0].href, title: "All projects" },
    stackLabel: "Technology stack",
    contributionsLabel: "Recent development activity",
    factsLabel: "At a glance",
    referencesLabel: "Architecture and source references",
  },
  article: {
    eyebrow: "Writing",
    linksLabel: "Article navigation",
    referencesLabel: "References",
    relatedLabel: "Related writing",
    publishedLabel: "Published",
    back: { href: mainNav[1].href, title: "All writing" },
  },
} as const;

export const relatedPagesLabel = "Keep exploring";

export const shellCopy = {
  copyrightNotice: "All rights reserved.",
  footerContactLabel: "Contact",
  footerBio:
    "Product engineering, open source, and notes on building for the web.",
} as const;

export const siteCallToAction = {
  eyebrow: "Let's collaborate",
  title: "Let’s build something together.",
  description:
    "Building a web product, improving a system, or exploring an AI feature? Let’s talk about what you have in mind.",
  contactLabel: "Choose how to get in touch",
  contactPage: { label: "All contact details", destination: contactNav },
  secondary: { label: "View résumé", destination: resumeNav },
} as const;

export const newsletterCopy = {
  title: "Stay in the loop.",
  description:
    "Occasional updates on projects, experiments, and engineering notes.",
  emailLabel: "Email address",
  placeholder: "you@example.com",
  submitLabel: "Subscribe",
  subscribedLabel: "Subscribed",
  consent: "By subscribing, you agree to receive these updates by email.",
  success: "Thanks! Your email has been added to the list.",
  invalidEmail: "Please enter a valid email address.",
  unavailable:
    "Email signup is temporarily unavailable. Follow updates or get in touch instead.",
  offline: "You’re offline. Reconnect before subscribing.",
  error: "Could not save your email right now. Please try again later.",
} as const;
