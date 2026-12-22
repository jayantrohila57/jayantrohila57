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
    label: "Projects",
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
    description: "Profile and background",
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

export const experienceNav = {
  label: "Experience",
  href: "/experience",
  description: "Employment, internships, and responsibilities",
  parent: "/about",
  kind: "page",
  keywords: ["career", "employment", "roles", "work history"],
} as const satisfies NavItem;

export const educationNav = {
  label: "Education",
  href: "/education",
  description: "Degrees, diploma, and certifications",
  parent: "/about",
  kind: "page",
  keywords: ["school", "degree", "diploma", "certificates"],
} as const satisfies NavItem;

export const profileNav = [experienceNav, educationNav] as const;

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
