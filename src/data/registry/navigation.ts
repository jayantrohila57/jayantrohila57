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

export const emailNav = {
  label: "Send an email",
  href: `mailto:${publicIdentity.contactEmail}`,
  description: publicIdentity.contactEmail,
  keywords: ["email", "mail", "contact"],
  kind: "action",
  parent: "/contact",
} as const satisfies NavItem;

export const phoneNav = {
  label: "Call",
  href: `tel:${publicIdentity.contactPhone}`,
  description: publicIdentity.contactPhoneDisplay,
  kind: "action",
  parent: "/contact",
  keywords: ["phone", "mobile", "telephone", "call"],
} as const satisfies NavItem;

export const whatsappNav = {
  label: "WhatsApp",
  href: `https://wa.me/${publicIdentity.contactPhone.slice(1)}`,
  description: "Start a WhatsApp conversation",
  kind: "action",
  parent: "/contact",
  keywords: ["message", "chat", "whatsapp"],
} as const satisfies NavItem;

export const directContactNav = [emailNav, whatsappNav, phoneNav] as const;

export const updatesNav = {
  label: "Updates",
  href: "/updates",
  description: "A chronological record of verified project releases",
  parent: "/writing",
  kind: "page",
  keywords: ["changelog", "release", "milestones", "updates"],
} as const satisfies NavItem;

export const skillsNav = {
  label: "Skills & stack",
  href: "/skills",
  description: "Technical skills, technologies and documented experience",
  kind: "page",
  parent: "/about",
  keywords: ["skills", "tech stack", "technologies", "tools", "competencies"],
} as const satisfies NavItem;

export const openSourceNav = {
  label: "Open source",
  href: "/open-source",
  description: "Public repositories, languages, licences and release history",
  parent: "/work",
  kind: "page",
  keywords: [
    "github",
    "repositories",
    "open source",
    "license",
    "packages",
    "contributions",
  ],
} as const satisfies NavItem;
