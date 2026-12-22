/** Public fragments are kept here so links and search target the same visible heading. */
export const anchors = {
  overview: "overview",
  homeExplore: "explore",
  workIndex: "lab",
  writingIndex: "engineering",
  aboutLinks: "about-links",
  directoryIndex: "link-directory",
  contactOptions: "contact-options",
  support: "support-work",
  resumeDownload: "download-resume",
  resumeExperience: "experience",
  projectLinks: "project-links",
  projectStack: "project-stack",
  articleLinks: "article-navigation",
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
