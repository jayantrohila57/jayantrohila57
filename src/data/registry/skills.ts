import { experienceAnchor, slugAnchor } from "./anchors";
import { experienceRecords } from "./experience-data";
import { skillsNav } from "./navigation";
import { getAllWorkProjects } from "./work";

export const skillsPage = {
  nav: skillsNav,
  eyebrow: "Profile / Technical skills",
  description:
    "A practical catalogue of my profile-listed skills and technologies used in public projects, professional experience and engineering experiments.",
  profileLabel: "LinkedIn-listed skill",
  experienceLabel: "Professional experience",
  projectLabel: "Project evidence",
  articleLabel: "Writing evidence",
  sourceLabel: "LinkedIn profile",
  groups: [
    {
      id: "engineering-skills",
      title: "Engineering foundations",
      items: [
        "Full-Stack Development",
        "Front-End Development",
        "Responsive Web Design",
        "Git",
        "Software architecture",
      ],
    },
    {
      id: "languages",
      title: "Languages & formats",
      items: [
        "TypeScript",
        "JavaScript",
        "HTML",
        "CSS",
        "Go",
        "Bash",
        "JSON",
        "MDX",
      ],
    },
    {
      id: "frontend",
      title: "Frontend & design systems",
      items: [
        "React",
        "Next.js",
        "Tailwind CSS",
        "shadcn/ui",
        "Base UI",
        "COSS UI",
        "TanStack Table",
        "React Hook Form",
        "Zod",
        "Vite",
      ],
    },
    {
      id: "backend",
      title: "Backend & data",
      items: [
        "Node.js",
        "REST APIs",
        "tRPC",
        "Fastify",
        "PostgreSQL",
        "Drizzle ORM",
        "Better Auth",
        "Razorpay",
        "pgvector",
        "Spotify Web API",
      ],
    },
    {
      id: "ai",
      title: "AI & agent engineering",
      items: [
        "AI Agents",
        "LLM Integration",
        "Vercel AI SDK",
        "Ollama",
        "Google Gemini",
        "Gemma",
        "EmbeddingGemma",
        "Hybrid RAG",
        "AI Elements",
        "ADK",
        "MCP",
      ],
    },
    {
      id: "infrastructure",
      title: "Infrastructure & developer tooling",
      items: [
        "Docker Compose",
        "Podman",
        "CoreDNS",
        "AWS CLI",
        "pnpm",
        "Turborepo",
        "GitHub Actions",
        "Biome",
        "Ink",
        "Visual Studio Code",
        "ServiceNow",
        "Vercel",
      ],
    },
    {
      id: "testing",
      title: "Testing & quality",
      items: ["Vitest", "Playwright"],
    },
    {
      id: "observability",
      title: "Observability & quality",
      items: [
        "OpenTelemetry",
        "Pino",
        "Grafana Alloy",
        "Loki",
        "Tempo",
        "Prometheus",
        "Node Exporter",
        "cAdvisor",
        "PostgreSQL Exporter",
        "Grafana",
        "k6",
      ],
    },
  ],
} as const;

const listedSkills = [
  "AI Agents",
  "LLM Integration",
  "PostgreSQL",
  "tRPC",
  "Git",
  "Responsive Web Design",
  "Full-Stack Development",
  "Front-End Development",
  "REST APIs",
  "HTML",
  "CSS",
  "JavaScript",
  "Node.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Next.js",
] as const;

type SkillEvidence = {
  label: string;
  href: string;
  kind: "work" | "project" | "article" | "credential";
};
type SkillRecord = {
  id: string;
  title: string;
  listed: boolean;
  evidence: SkillEvidence[];
};

const articleEvidence = [
  {
    title: "Responsive layout audit",
    href: "/writing/layout-shells-stop-padding-page-by-page",
    skills: ["Playwright", "Responsive Web Design"],
  },
  {
    title: "Building a financial AI system",
    href: "/writing/financial-ai-retrieval-and-computation",
    skills: [
      "Ollama",
      "Gemma",
      "EmbeddingGemma",
      "pgvector",
      "Hybrid RAG",
      "AI Elements",
      "Vercel AI SDK",
    ],
  },
  {
    title: "Observability at scale",
    href: "/writing/observability-at-scale",
    skills: [
      "OpenTelemetry",
      "Pino",
      "Grafana Alloy",
      "Loki",
      "Tempo",
      "Prometheus",
      "Node Exporter",
      "cAdvisor",
      "PostgreSQL Exporter",
      "Grafana",
      "k6",
      "Docker Compose",
    ],
  },
  {
    title: "Deployment optimization",
    href: "/writing/deployment-pipeline-optimization",
    skills: ["Podman", "pnpm", "Turborepo"],
  },
  {
    title: "AI application architecture",
    href: "/writing/ai-sdk-application-architecture",
    skills: [
      "LLM Integration",
      "AI Agents",
      "Software architecture",
      "Vercel AI SDK",
    ],
  },
  {
    title: "Independent agent review",
    href: "/writing/elephant-goldfish-model",
    skills: ["AI Agents", "Software architecture"],
  },
  {
    title: "Agent execution loop",
    href: "/writing/agent-loop-architecture",
    skills: ["Software architecture", "AI Agents", "MCP"],
  },
] as const;

const normalized = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]/gu, "");
const equivalents: Record<string, string> = {
  reactjs: "react",
  cascadingstylesheetscss: "css",
};
const key = (name: string) => equivalents[normalized(name)] ?? normalized(name);
const same = (left: string, right: string) => key(left) === key(right);
const matches = (names: readonly string[], name: string) =>
  names.some((item) => same(item, name));

export function getSkillGroups() {
  const projects = getAllWorkProjects();
  const known = new Set(
    skillsPage.groups.flatMap((group) => group.items.map(key)),
  );
  const additional = [
    ...new Set(
      projects
        .flatMap((project) => project.stack)
        .filter((item) => !known.has(key(item))),
    ),
  ];
  const groups = [
    ...skillsPage.groups,
    {
      id: "additional-technologies",
      title: "Additional project technologies",
      items: additional,
    },
  ];
  return groups
    .map((group) => ({
      id: group.id,
      title: group.title,
      skills: group.items
        .map((name): SkillRecord => {
          const evidence: SkillEvidence[] = [
            ...experienceRecords
              .filter(
                (item) =>
                  matches(item.stack, name) ||
                  (name === "Full-Stack Development" &&
                    item.title === "Product Engineer") ||
                  (name === "Front-End Development" &&
                    matches(item.stack, "React")) ||
                  (name === "Responsive Web Design" &&
                    item.organization.startsWith("Binmile")),
              )
              .map((item) => ({
                kind: "work" as const,
                label: item.organization.split(" Pvt.")[0],
                href: `/experience#${experienceAnchor(item.organization)}`,
              })),
            ...projects
              .filter((item) => matches(item.stack, name))
              .map((item) => ({
                kind: "project" as const,
                label: item.title,
                href: `/work/${item.slug}`,
              })),
            ...articleEvidence
              .filter((item) => matches(item.skills, name))
              .map((item) => ({
                kind: "article" as const,
                label: item.title,
                href: item.href,
              })),
            ...(["ADK", "MCP"].includes(name)
              ? [
                  {
                    kind: "credential" as const,
                    label: "Google ADK & MCP badge",
                    href: "/education#credential-build-collaborative-multi-agent-systems-with-adk-mcp",
                  },
                ]
              : []),
            ...(name === "Responsive Web Design"
              ? [
                  {
                    kind: "credential" as const,
                    label: "freeCodeCamp credential",
                    href: "/education#credential-responsive-web-design",
                  },
                ]
              : []),
            ...(name === "Ollama" || name === "Google Gemini"
              ? [
                  {
                    kind: "project" as const,
                    label: "Modelry",
                    href: "/work/modelry",
                  },
                ]
              : []),
          ];
          return {
            id: `skill-${slugAnchor(name)}`,
            title: name,
            listed: matches(listedSkills, name),
            evidence,
          };
        })
        .filter((skill) => skill.listed || skill.evidence.length),
    }))
    .filter((group) => group.skills.length);
}
