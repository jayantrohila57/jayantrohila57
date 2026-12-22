/** Proposed freelance engagements, grounded in the public portfolio. */
export const freelanceServices = [
  {
    id: "product",
    icon: "product",
    title: "SaaS & web products",
    description:
      "Turn a product idea or an existing application into a dependable experience that people can use.",
    deliverables: [
      "MVPs & new features",
      "Authentication and user flows",
      "Full-stack integrations",
    ],
    project: "loftlancer",
  },
  {
    id: "dashboard",
    icon: "dashboard",
    title: "Dashboards & design systems",
    description:
      "Make complex workflows feel clear, fast, and consistent, from data-heavy admin tools to component libraries.",
    deliverables: [
      "Responsive dashboards",
      "Forms, tables & filters",
      "Reusable component systems",
    ],
    project: "feature-kit",
  },
  {
    id: "ai",
    icon: "ai",
    title: "AI-powered experiences",
    description:
      "Bring AI into useful product workflows with an interface built around the person using it.",
    deliverables: [
      "AI chat and assistants",
      "Streaming and model integration",
      "Structured data workflows",
    ],
    project: "modelry",
  },
] as const;

export const freelanceProcess = [
  {
    title: "Understand the problem",
    description:
      "Discuss your users, requirements, constraints and the outcome you want.",
  },
  {
    title: "Agree on the scope",
    description:
      "Prioritize the work, identify risks and agree on the deliverables before implementation.",
  },
  {
    title: "Build and review",
    description:
      "Develop in small, reviewable increments with a preview that you can try.",
  },
  {
    title: "Verify and hand over",
    description:
      "Check functionality, accessibility and performance; document the work for your team.",
  },
] as const;
