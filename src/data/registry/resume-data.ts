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
  summary:
    "Product Engineer with ~2.5 years shipping React and Next.js products — validation-heavy forms and data tables, typed APIs, and AI features. Open-source work includes Loftlancer (encrypted secrets manager), Feature Kits (shadcn registry of form and data-table kits), Modelry (streaming AI lab with a credits ledger), and Lucsum (storefront for my streetwear brand).",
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
  projects: [
    {
      name: "Loftlancer",
      href: "https://github.com/jayantrohila57/loftlancer",
      liveHref: "https://loftlancer.com",
      summary:
        "Environment and secrets manager — AES-256-GCM encryption at rest, tRPC, Drizzle, Better Auth, Turborepo.",
    },
    {
      name: "Feature Kits",
      href: "https://github.com/jayantrohila57/feature-kit",
      liveHref: "https://feature-kits.vercel.app",
      summary:
        "Form, data-table, layout and uploader kits for React/Next.js, shipped as a shadcn registry — React Hook Form, Zod, TanStack Table.",
    },
    {
      name: "Modelry",
      href: "https://github.com/jayantrohila57/modelry",
      liveHref: "https://modelry.vercel.app",
      summary:
        "AI lab — streaming chat on the Vercel AI SDK (Ollama / Gemini), threads, credits ledger, tRPC, Drizzle, Better Auth.",
    },
    {
      name: "Lucsum",
      href: "https://github.com/jayantrohila57/lucsum",
      liveHref: "https://lucsum.vercel.app",
      summary:
        "Storefront for my streetwear brand — Next.js, tRPC, Drizzle, Better Auth, server-verified Razorpay checkout.",
    },
  ] satisfies ResumeProject[],
};

export const RESUME_PDF_PATH = resumeFile.href;
