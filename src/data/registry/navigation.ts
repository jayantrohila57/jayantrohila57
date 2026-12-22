import { publicIdentity } from "./identity";

export type NavItem = {
  label: string;
  href: string;
  description: string;
  parent?: string;
  kind: "page" | "section" | "external" | "file" | "action";
  category?: string;
  subcategory?: string;
  keywords?: readonly string[];
};

export const mainNav = [
  {
    label: "Work",
    href: "/work",
    description: "Projects and case studies",
    parent: "/",
    kind: "page",
  },
  {
    label: "Writing",
    href: "/writing",
    description: "Notes and engineering articles",
    parent: "/",
    kind: "page",
  },
  {
    label: "About",
    href: "/about",
    description: "Experience and background",
    parent: "/",
    kind: "page",
  },
  {
    label: "Elsewhere",
    href: "/elsewhere",
    description: "Public profiles, projects, and posts",
    parent: "/",
    kind: "page",
  },
] as const satisfies readonly NavItem[];

export const homeNav = {
  label: "Home",
  href: "/",
  description: `${publicIdentity.name}’s portfolio`,
  kind: "page",
} as const satisfies NavItem;
export const resumeNav = {
  label: "Résumé",
  href: "/resume",
  description: "Experience, skills, and education",
  parent: "/",
  kind: "page",
  keywords: ["cv", "resume"],
} as const satisfies NavItem;
export const contactNav = {
  label: "Contact",
  href: "/contact",
  description: `Get in touch with ${publicIdentity.name.split(" ")[0]}`,
  parent: "/",
  kind: "page",
} as const satisfies NavItem;
export const resumeFile = {
  label: "Download résumé",
  href: "/resume.pdf",
  description: "Download the public résumé PDF",
  parent: "/resume",
  kind: "file",
  keywords: ["pdf", "cv", "resume"],
} as const satisfies NavItem;
