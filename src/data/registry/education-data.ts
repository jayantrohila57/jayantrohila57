import type { Brand } from "./brands";

export const credentialIssuers = {
  anthropic: {
    brand: "anthropic",
    surface: "#563D36",
  },
  google: {
    brand: "google-cloud",
    surface: "#304158",
  },
  freecodecamp: {
    brand: "freecodecamp",
    surface: "#413C49",
  },
} as const satisfies Record<string, { brand: Brand; surface: string }>;

type AcademicRecord = {
  credential: string;
  institution: string;
  period: string;
};

export type CertificationRecord = AcademicRecord & {
  kind: "certification";
  href: string;
  issuer: keyof typeof credentialIssuers;
  artworkTitle?: string;
  summary: string;
  issuedOn: string;
  credentialType: "completion-badge" | "skill-badge" | "certification";
};

type EducationRecord =
  | (AcademicRecord & {
      kind: "degree";
      institutionLink: { href: string; kind: "website" | "listing" };
    })
  | CertificationRecord;

export const educationRecords: readonly EducationRecord[] = [
  {
    kind: "degree",
    credential: "B.Tech, Computer Science",
    institution: "Dev Bhoomi Group of Institutions, Saharanpur",
    institutionLink: { href: "https://dbgi.in/", kind: "website" },
    period: "2020–2023",
  },
  {
    kind: "degree",
    credential: "Diploma, Computer Science",
    institution:
      "DWARIKADHEESH Research Education & Management School, Saharanpur",
    period: "2016–2019",
    institutionLink: { href: "https://dreamscollege.org/", kind: "website" },
  },
  {
    kind: "certification",
    credential: "Claude Academy: Claude Platform 101",
    artworkTitle: "Claude Platform 101",
    institution: "Anthropic",
    issuer: "anthropic",
    period: "Oct 31, 2026",
    issuedOn: "2026-10-31",
    credentialType: "completion-badge",
    summary:
      "Covers Claude API requests, tool use, and how to build an agent loop with the SDK.",
    href: "https://academy.claude.com/verify/315bbe4c45ff836c3849344f93bd1e86",
  },
  {
    kind: "certification",
    credential: "Build Collaborative Multi-Agent Systems with ADK & MCP",
    institution: "Google",
    issuer: "google",
    period: "Oct 25, 2026",
    issuedOn: "2026-10-25",
    credentialType: "skill-badge",
    summary:
      "A hands-on badge for building collaborative multi-agent systems with the Agent Development Kit and Model Context Protocol.",
    href: "https://www.skills.google/public_profiles/a8886ac2-1d1f-426e-b8cc-4ef6e759a59a/badges/29101224",
  },
  {
    kind: "certification",
    credential: "Create Your First Gemini Enterprise Application",
    institution: "Google",
    issuer: "google",
    period: "Oct 23, 2026",
    issuedOn: "2026-10-23",
    credentialType: "skill-badge",
    summary:
      "A hands-on badge for building a Gemini Enterprise app, connecting data sources, and using search and analysis across them.",
    href: "https://www.skills.google/public_profiles/a8886ac2-1d1f-426e-b8cc-4ef6e759a59a/badges/29064981",
  },
  {
    kind: "certification",
    credential: "Enterprise Agents and Use Cases",
    institution: "Google",
    issuer: "google",
    period: "Oct 23, 2026",
    issuedOn: "2026-10-23",
    credentialType: "completion-badge",
    summary:
      "Covers choosing the right type of AI agent for a business workflow and defining how to measure its impact.",
    href: "https://www.skills.google/public_profiles/a8886ac2-1d1f-426e-b8cc-4ef6e759a59a/badges/29064362",
  },
  {
    kind: "certification",
    credential: "Agent Fundamentals",
    institution: "Google",
    issuer: "google",
    period: "Oct 23, 2026",
    issuedOn: "2026-10-23",
    credentialType: "completion-badge",
    summary:
      "Introduces how AI agents pursue goals autonomously and where they add value in real workflows.",
    href: "https://www.skills.google/public_profiles/a8886ac2-1d1f-426e-b8cc-4ef6e759a59a/badges/29060888",
  },
  {
    kind: "certification",
    credential: "Responsive Web Design",
    institution: "freeCodeCamp",
    issuer: "freecodecamp",
    period: "Feb 17, 2022",
    issuedOn: "2022-02-17",
    credentialType: "certification",
    summary:
      "Covers HTML, CSS, responsive layouts, and accessibility through practical website projects.",
    href: "https://www.freecodecamp.org/certification/jayant_rohila/responsive-web-design",
  },
];
