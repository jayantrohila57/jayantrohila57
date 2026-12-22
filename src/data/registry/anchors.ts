/** Public fragments are kept here so links and search target the same visible heading. */
export const anchors = {
  overview: "overview",
  homeWork: "selected-work",
  homeExperience: "experience",
  homeServices: "services",
  homeEngineering: "how-i-build",
  homeWorkflow: "your-workflow",
  homeTools: "tools",
  homeLab: "lab",
  homeExplore: "explore",
  workIndex: "lab",
  writingIndex: "engineering",
  writingPosts: "blog",
  writingNotes: "learning-notes",
  writingCaseStudies: "case-studies",
  aboutLinks: "about-links",
  aboutStrengths: "strengths",
  directoryIndex: "link-directory",
  contactOptions: "contact-options",
  otherContactChannels: "other-contact-channels",
  support: "support-work",
  resumeDownload: "download-resume",
  resumeSummary: "summary",
  resumeProjects: "selected-projects",
  experienceHistory: "experience",
  educationDegrees: "education",
  educationCredentials: "certifications",
  relatedPages: "related-pages",
  resumeSkills: "technical-skills",
  projectFacts: "at-a-glance",
  projectLinks: "project-links",
  projectStack: "project-stack",
  projectReferences: "project-references",
  articleLinks: "article-navigation",
  articleReferences: "references",
  collaboration: "lets-talk",
  newsletter: "newsletter",
  footer: "footer",
  footerSignoff: "footer-signoff",
} as const;

export function slugAnchor(label: string) {
  return label
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/gu, "-")
    .replace(/^-+|-+$/gu, "");
}

export function footerZoneAnchor(id: string) {
  return `footer-zone-${id}`;
}
export function footerGroupAnchor(id: string) {
  return `footer-${id}`;
}
export function footerSectionAnchor(group: string, section: string) {
  return `footer-${group}-${section}`;
}
export function directoryGroupAnchor(category: string, subcategory: string) {
  return `${category}-${subcategory}`;
}
export function experienceAnchor(organization: string) {
  return `experience-${slugAnchor(organization)}`;
}
export function technologyAnchor(name: string) {
  return `technology-${slugAnchor(name)}`;
}

export function certificationAnchor(credential: string) {
  return `credential-${slugAnchor(credential)}`;
}

export function institutionAnchor(institution: string) {
  return `institution-${slugAnchor(institution)}`;
}

export function toolGroupAnchor(id: string) {
  return `stack-${id}`;
}
