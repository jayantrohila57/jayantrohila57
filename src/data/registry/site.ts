import type { Viewport } from "next";
import { homePageDescription, homePageTitle } from "@/data/registry/page-seo";

import { publicIdentity } from "./identity";
import { resumeFile, resumeNav } from "./navigation";
import { resumeRevision } from "./resume-data";

export const publicHeadline = publicIdentity.headline;

export const heroHeadline =
  "I help founders and teams build dependable SaaS products, dashboards, and AI-powered web applications.";

export const heroSupportingLine =
  "From an early idea to a production-ready feature, I work across the interface, API, and data layer using React, Next.js, and TypeScript.";

export const heroStatusLine =
  "Product Engineer at aiQmen · Noida · open to frontend, full-stack and AI product engineering roles";

export const specializationLine =
  "Product engineering across the stack — complex UI, typed APIs, data-heavy workflows, and AI features.";

/** Longer bio for page body, JSON-LD, and social image cards — not for HTML meta snippets. */
export const longAbout =
  "Product Engineer in Noida working across React/Next.js, the full stack, and AI features. I ship product interfaces — dashboards, forms, and multi-step workflows — and own features through typed APIs, auth, PostgreSQL, and LLM integrations. Open-source case studies include Loftlancer, Feature Kits, Modelry, and Lucsum. Building production software since 2024 (Binmile, now aiQmen).";

/** ~150 chars for meta / OG / Twitter descriptions. */
export const metaDescription = homePageDescription;

/** @deprecated Use `longAbout` or `metaDescription` explicitly. */
export const shortAbout = longAbout;

export const siteConfig = {
  siteName: publicIdentity.name,
  siteTitle: homePageTitle,
  siteDescription: metaDescription,
  longDescription: longAbout,
  siteUrl: publicIdentity.siteUrl,

  author: {
    name: publicIdentity.name,
    role: publicIdentity.role,
    jobTitle: publicHeadline,
    employer: publicIdentity.employer,
  },

  contact: {
    email: publicIdentity.contactEmail,
    location: publicIdentity.location,
    hireable: true,
  },

  social: publicIdentity.social,

  seo: {
    keywords: [
      "jayant rohila",
      "product engineer",
      "frontend engineer",
      "full-stack engineer",
      "ai features",
      "software engineer",
      "next.js",
      "react",
      "typescript",
      "portfolio",
      "noida",
    ],
    locale: "en_IN",
  },

  theme: {
    background: "#0b0d0f",
    surface: "#12151a",
    panel: "#161a21",
    elevated: "#1c2129",
    border: "#2a3038",
    muted: "#9aa3af",
    foreground: "#eceff3",
    accent: "#7dd3a8",
  },

  analytics: {
    googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID,
    vercelAnalytics: true,
  },

  resumePath: resumeNav.href,
  resumePdfPath: resumeFile.href,
  resumeUpdatedLabel: `PDF · updated ${resumeRevision}`,
};

export const baseViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    {
      media: "(prefers-color-scheme: dark)",
      color: siteConfig.theme.background,
    },
  ],
  colorScheme: "light dark",
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export function getAbsoluteUrl(path = "") {
  return new URL(path || "/", siteConfig.siteUrl).href;
}
