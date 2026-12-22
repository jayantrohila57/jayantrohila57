import type { ProjectSlug } from "./content/projects";
import { educationRecords } from "./education-data";
import { experienceRecords } from "./experience-data";
import { publicIdentity } from "./identity";
import { resumeFile } from "./navigation";

export type ResumeProject = {
  name: string;
  href: string;
  liveHref?: string;
  summary: string;
};

export const resumeData = {
  name: publicIdentity.name,
  headline: publicIdentity.headline,
  location: publicIdentity.location,
  email: publicIdentity.contactEmail,
  phone: publicIdentity.contactPhoneDisplay,
  summary:
    "Product Engineer building React and Next.js products since 2024, including complex forms, data-heavy dashboards, typed APIs, and AI-powered features. Independent projects include Loftlancer, Feature Kits, Modelry, Lucsum, Portcn and Tideview.",
  links: [
    { label: "Portfolio", href: publicIdentity.siteUrl },
    { label: "GitHub", href: publicIdentity.social.github },
    { label: "LinkedIn", href: publicIdentity.social.linkedin },
  ],
  experience: experienceRecords,
  education: educationRecords,
  skills: [
    "TypeScript, JavaScript, HTML/CSS, React, Next.js (App Router), Tailwind, shadcn/ui, TanStack Query, React Hook Form, Zod",
    "Vercel AI SDK, Ollama, Google Gemini (Modelry)",
    "Node.js, Express, REST, tRPC, PostgreSQL, Neon, Drizzle, MongoDB (where used in projects)",
    "Better Auth, Razorpay (e-commerce), Vercel, Docker, GitHub Actions, Vitest, ESLint/Biome",
    "ServiceNow administration (trainee role, Braeon Technocrats)",
  ],
};

export const resumeProjectSlugs = [
  "loftlancer",
  "feature-kit",
  "modelry",
  "lucsum",
  "portcn",
  "tideview",
] as const satisfies readonly ProjectSlug[];
export const resumeRevision = "December 2026";

export const RESUME_PDF_PATH = resumeFile.href;
