/** Public, route-specific search copy; also supplies the sitemap allowlist. */
export const homePageTitle =
  "Jayant Rohila — Product Engineer | React, Next.js & AI";
export const homePageDescription =
  "Jayant Rohila is a Product Engineer in Noida building SaaS interfaces, full-stack products and AI features with React, Next.js and TypeScript.";

type PageSeo = { title: string; description: string; noIndex?: boolean };

export const staticPageSeo = {
  "/": {
    title: homePageTitle,
    description: homePageDescription,
  },
  "/work": {
    title: "Projects & case studies | Jayant Rohila",
    description:
      "Explore Jayant Rohila’s public projects, from SaaS and AI apps to developer tools, infrastructure labs and game experiments.",
  },
  "/writing": {
    title: "Engineering articles & notes | Jayant Rohila",
    description:
      "Read Jayant Rohila’s writing on frontend engineering, Next.js, AI agents, retrieval, observability and software delivery.",
  },
  "/elsewhere": {
    title: "Social profiles & public links | Jayant Rohila",
    description:
      "Find Jayant Rohila’s official public profiles on GitHub, LinkedIn, developer communities, social media and creator platforms.",
  },
  "/about": {
    title: "About Jayant Rohila — Product Engineer",
    description:
      "Meet Jayant Rohila, a Product Engineer in Noida with experience at aiQmen and Binmile in React, Next.js and full-stack product development.",
  },
  "/experience": {
    title: "Professional experience | Jayant Rohila",
    description:
      "Jayant Rohila’s career history, engineering roles, responsibilities and technology stacks across product development and software teams.",
  },
  "/education": {
    title: "Education & certifications | Jayant Rohila",
    description:
      "Explore Jayant Rohila’s computer science education, verified certificates, professional learning milestones and issuing organizations.",
  },
  "/contact": {
    title: "Contact Jayant Rohila — Product Engineer",
    description:
      "Connect with Jayant Rohila about frontend and full-stack engineering, product development, collaboration or open-source work.",
  },
  "/resume": {
    title: "Résumé & CV | Jayant Rohila",
    description:
      "View and download Jayant Rohila’s résumé, with professional experience, education, technical skills and selected projects.",
  },
  "/skills": {
    title: "Technical skills & stack | Jayant Rohila",
    description:
      "Explore Jayant Rohila’s technical skills in frontend systems, APIs, databases, AI engineering, delivery and developer tooling.",
  },
  "/personal": {
    title: "Personal interests & setup | Jayant Rohila",
    description:
      "A personal look at Jayant Rohila’s interests in music, photography, gaming, creative experiments and his everyday technology setup.",
  },
  "/updates": {
    title: "Project releases & updates | Jayant Rohila",
    description:
      "Follow verified release notes and milestones for Jayant Rohila’s open-source developer tools and projects.",
  },
  "/open-source": {
    title: "Open-source repositories & contributions | Jayant Rohila",
    description:
      "Browse Jayant Rohila’s public GitHub repositories, open-source contributions, licensing, packages and release history.",
  },
  "/privacy": {
    title: "Privacy policy | Jayant Rohila",
    description:
      "Learn how jayantrohila.com handles information, website preferences, newsletter subscriptions and privacy choices.",
  },
  "/terms": {
    title: "Terms & conditions | Jayant Rohila",
    description:
      "Read the terms for using Jayant Rohila’s portfolio, articles, public resources and external links.",
  },
  "/subscriptions": {
    title: "Manage newsletter subscription | Jayant Rohila",
    description:
      "Review or manage your newsletter subscription on jayantrohila.com.",
    noIndex: true,
  },
} satisfies Record<string, PageSeo>;

export type StaticPagePath = keyof typeof staticPageSeo;
