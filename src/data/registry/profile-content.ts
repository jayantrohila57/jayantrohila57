import { technologyAnchor } from "./anchors";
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

const toolGroups = [
  {
    title: "Frontend",
    names: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "APIs and data",
    names: ["tRPC", "Drizzle ORM", "PostgreSQL", "Neon"],
  },
  {
    title: "Platform and quality",
    names: [
      "Better Auth",
      "Razorpay",
      "Vercel",
      "Vitest",
      "Biome",
      "GitHub Actions",
    ],
  },
  { title: "AI", names: ["Vercel AI SDK", "Ollama", "Google Gemini"] },
] as const;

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
  return toolGroups.map((group) => ({
    title: group.title,
    tools: group.names.map((label) => {
      const match = projects
        .map((project) => ({
          project,
          stackEntry: project.stack.find(
            (item) => normalize(item) === normalize(label),
          ),
        }))
        .find((entry) => entry.stackEntry);
      return {
        label,
        href: match?.stackEntry
          ? `/work/${match.project.slug}#${technologyAnchor(match.stackEntry)}`
          : undefined,
      };
    }),
  }));
}
