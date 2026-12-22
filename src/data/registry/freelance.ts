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
  {
    id: "backend",
    icon: "backend",
    title: "Backend & integrations",
    description:
      "Connect your product to reliable APIs, business systems and data. Make the application work beyond the interface.",
    deliverables: [
      "Typed APIs & database models",
      "Authentication & payments",
      "Third-party service integrations",
    ],
    project: "lucsum",
  },
  {
    id: "reliability",
    icon: "reliability",
    title: "Deployment & reliability",
    description:
      "Take your application from development to a dependable release, with repeatable environments and visibility into how it runs.",
    deliverables: [
      "CI/CD & containerized environments",
      "Performance & quality checks",
      "Monitoring & operational visibility",
    ],
    project: "infra-lab",
  },
] as const;

export const freelanceProcessIntro =
  "A clear path from the first conversation to a working product, with decisions and deliverables visible at every step.";

export const freelanceProcess = [
  {
    id: "discovery",
    phase: "Discovery",
    title: "Understand the problem",
    description:
      "We start with your users, business goals, existing product and constraints. Together we identify what needs to change and why.",
    checkpoints: ["User needs & goals", "Existing product & constraints"],
    outcome: "A shared problem brief",
  },
  {
    id: "planning",
    phase: "Planning",
    title: "Agree on the scope",
    description:
      "Break the work into priorities, milestones and acceptance criteria, with the trade-offs clear before implementation.",
    checkpoints: ["Prioritized scope", "Milestones & acceptance criteria"],
    outcome: "An agreed delivery plan",
  },
  {
    id: "delivery",
    phase: "Development",
    title: "Build and review",
    description:
      "Develop in small, reviewable increments. Try the working previews, give feedback and refine the next iteration together.",
    checkpoints: ["Reviewable working previews", "Feedback & iteration"],
    outcome: "A working product you can try",
  },
  {
    id: "handover",
    phase: "Release",
    title: "Verify and hand over",
    description:
      "Check the agreed requirements, accessibility and performance, prepare the release and document the work for your team.",
    checkpoints: ["Quality & acceptance checks", "Documentation & handover"],
    outcome: "A documented, release-ready delivery",
  },
] as const;

export type FreelanceProcessId = (typeof freelanceProcess)[number]["id"];
