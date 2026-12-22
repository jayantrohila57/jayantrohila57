import { technologyAnchor } from "./anchors";
import { getSkillGroups } from "./skills";
import { getAllWorkProjects } from "./work";

export const engineeringPractices = [
  {
    title: "Product UI",
    description:
      "Design data-heavy workflows around the task: make forms, tables, filters, validation, and empty states work together.",
    project: "feature-kit",
  },
  {
    title: "Typed architecture",
    description:
      "Keep input validation and API contracts explicit from the interface to the data layer.",
    project: "lucsum",
  },
  {
    title: "Reusable systems",
    description:
      "Extract UI and application patterns once they repeat, without making every feature fit the same abstraction.",
    project: "feature-kit",
  },
  {
    title: "Quality and delivery",
    description:
      "Keep linting, type checks, tests, and release automation close to the code so changes are easier to verify.",
    project: "tideview",
  },
] as const;

export const toolGroups = [
  {
    id: "frontend",
    title: "Frontend engineering",
    description:
      "Fast, responsive interfaces with a strong foundation in server rendering, accessibility and user experience.",
    capabilities: [
      "App Router & server components",
      "Responsive product interfaces",
      "Complex state and forms",
    ],
    names: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
    example: { label: "Loftlancer", href: "/work/loftlancer" },
  },
  {
    id: "design",
    title: "Design systems",
    description:
      "Consistent, reusable components that turn hard-to-maintain interfaces into a system your team can extend.",
    capabilities: [
      "Accessible primitives",
      "Data tables and form kits",
      "Shared components & tokens",
    ],
    names: [
      "COSS UI",
      "Base UI",
      "shadcn/ui",
      "TanStack Table",
      "React Hook Form",
      "Zod",
    ],
    example: { label: "Feature Kits", href: "/work/feature-kit" },
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description:
      "Connect product workflows to typed service contracts, authentication and secure business operations.",
    capabilities: [
      "Typed API contracts",
      "Authentication & authorization",
      "Payments and integrations",
    ],
    names: [
      "Node.js",
      "REST APIs",
      "tRPC",
      "Fastify",
      "Better Auth",
      "Razorpay",
    ],
    example: { label: "Lucsum", href: "/work/lucsum" },
  },
  {
    id: "data",
    title: "Databases & retrieval",
    description:
      "Model application data, query it efficiently and keep structured information reliable as features grow.",
    capabilities: [
      "Relational data modelling",
      "Typed database access",
      "Vector and hybrid retrieval",
    ],
    names: ["PostgreSQL", "Drizzle ORM", "Neon", "pgvector", "Hybrid RAG"],
    example: {
      label: "Financial AI architecture",
      href: "/writing/financial-ai-retrieval-and-computation",
    },
  },
  {
    id: "ai",
    title: "AI engineering",
    description:
      "Integrate model-powered workflows into real products with streaming interfaces, tools and retrieval.",
    capabilities: [
      "AI chat & assistants",
      "Streaming model responses",
      "Agent and retrieval workflows",
    ],
    names: [
      "Vercel AI SDK",
      "Ollama",
      "Google Gemini",
      "AI Elements",
      "MCP",
      "ADK",
    ],
    example: { label: "Modelry", href: "/work/modelry" },
  },
  {
    id: "devops",
    title: "DevOps & infrastructure",
    description:
      "Build repeatable environments and delivery workflows, from local infrastructure to deployed web applications.",
    capabilities: [
      "Containerized development",
      "CI/CD and releases",
      "Monorepo workflows",
    ],
    names: [
      "Docker Compose",
      "Podman",
      "GitHub Actions",
      "Vercel",
      "pnpm",
      "Turborepo",
      "CoreDNS",
    ],
    example: { label: "Infra Lab", href: "/work/infra-lab" },
  },
  {
    id: "testing",
    title: "Testing & quality",
    description:
      "Catch regressions early and validate real user flows, code quality and performance before release.",
    capabilities: [
      "Unit and integration checks",
      "Browser & responsive audits",
      "Performance and load tests",
    ],
    names: ["Vitest", "Playwright", "Biome", "k6", "TypeScript"],
    example: {
      label: "Responsive layout audit",
      href: "/writing/layout-shells-stop-padding-page-by-page",
    },
  },
  {
    id: "observability",
    title: "Observability",
    description:
      "Instrument applications so failures, slow requests and infrastructure behavior can be investigated with evidence.",
    capabilities: [
      "Metrics, logs & traces",
      "Service and runtime telemetry",
      "Performance investigation",
    ],
    names: [
      "OpenTelemetry",
      "Pino",
      "Grafana",
      "Prometheus",
      "Loki",
      "Tempo",
      "Grafana Alloy",
    ],
    example: {
      label: "Observability at scale",
      href: "/writing/observability-at-scale",
    },
  },
] as const;

export type ToolGroupId = (typeof toolGroups)[number]["id"];

export const publicLabSlugs = [
  "stats-on-spotify",
  "infra-lab",
  "dns-lab",
  "cube",
  "floci",
] as const;

export function publicProjectLinks(slugs: readonly string[]) {
  const projects = getAllWorkProjects();
  return slugs.flatMap((slug) => {
    const project = projects.find((candidate) => candidate.slug === slug);
    return project
      ? [
          {
            title: project.title,
            href: `/work/${slug}`,
            description: project.summary,
          },
        ]
      : [];
  });
}

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/\b(?:css|orm)\b/gu, "")
    .replace(/[^a-z0-9]/gu, "");

export function getPublicToolGroups() {
  const projects = getAllWorkProjects();
  const skills = getSkillGroups().flatMap((group) => group.skills);
  return toolGroups.map((group) => ({
    ...group,
    tools: group.names.map((label) => {
      const match = projects
        .map((project) => ({
          project,
          stackEntry: project.stack.find(
            (item) => normalize(item) === normalize(label),
          ),
        }))
        .find((entry) => entry.stackEntry);
      const skill = skills.find(
        (skill) => normalize(skill.title) === normalize(label),
      );
      return {
        label,
        href: match?.stackEntry
          ? `/work/${match.project.slug}#${technologyAnchor(match.stackEntry)}`
          : skill
            ? `/skills#${skill.id}`
            : undefined,
      };
    }),
  }));
}

/** A conceptual architecture, not the deployment diagram of one particular project. */
export const stackArchitecture = {
  experience: {
    label: "Application experience",
    from: "design",
    to: "frontend",
    connection: "UI primitives",
  },
  api: {
    label: "Application logic",
    node: "backend",
    connection: "HTTP / typed RPC",
  },
  integrations: {
    label: "Data & intelligence",
    nodes: ["data", "ai"],
    connections: ["Queries & persistence", "Model & tool calls"],
  },
  operations: {
    label: "Delivery & reliability",
    nodes: ["devops", "testing", "observability"],
    connection: "Build, verify & monitor across the system",
  },
} as const;
