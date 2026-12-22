import type { PortfolioProject } from "./portfolio-types";
import type { ProjectArchitectureStep } from "./types";

export type PublicProjectSection = {
  id: string;
  title: string;
  body: readonly string[];
  list?: boolean;
  flow?: readonly ProjectArchitectureStep[];
  aliases?: readonly string[];
};

/** Keep fragments created before the expanded case-study structure working. */
const earlierFragments: Readonly<
  Record<string, Readonly<Record<string, string>>>
> = {
  "codethread-black": { purpose: "problem", distribution: "outcome" },
  cube: {
    idea: "problem",
    architecture: "system-architecture",
    status: "outcome",
  },
  "dns-lab": {
    layout: "system-architecture",
    "host-integration": "decisions",
    checks: "capabilities",
  },
  floci: {
    setup: "system-architecture",
    operations: "capabilities",
    scope: "outcome",
  },
  "infra-lab": {
    design: "system-architecture",
    operations: "capabilities",
    scope: "outcome",
  },
  jayantrohila57: { architecture: "system-architecture", rebuild: "outcome" },
  loftlancer: {
    approach: "contribution",
    engineering: "system-architecture",
    direction: "outcome",
  },
  portcn: {
    purpose: "problem",
    workflow: "capabilities",
    "platform-scope": "outcome",
  },
  tideview: {
    architecture: "system-architecture",
    shipped: "capabilities",
    scope: "outcome",
  },
};

/** One projection for project pages and section-level search. */
export function getPublicProjectSections(
  project: PortfolioProject,
): PublicProjectSection[] {
  const study = project.caseStudy;
  const sections: PublicProjectSection[] = study
    ? [
        { id: "problem", title: "The problem", body: [study.problem] },
        {
          id: "contribution",
          title: "What I built",
          body: [study.contribution],
        },
        ...(study.architecture?.length
          ? [
              {
                id: "system-architecture",
                title: "System architecture",
                body: study.architecture.map(
                  (step) => `${step.label}: ${step.description}`,
                ),
                flow: study.architecture,
              },
            ]
          : []),
        {
          id: "capabilities",
          title: "Capabilities",
          body: study.features,
          list: true,
        },
        {
          id: "decisions",
          title: "Design and engineering decisions",
          body: study.decisions,
          list: true,
        },
        {
          id: "challenges",
          title: "Challenges",
          body: study.challenges,
          list: true,
        },
        {
          id: "outcome",
          title: "Outcome and scope",
          body: [study.outcome, ...(study.maturity ? [study.maturity] : [])],
        },
      ]
    : [];
  return [...sections, ...project.sections]
    .filter((section) => section.body.length > 0)
    .map((section) => ({
      ...section,
      aliases: Object.entries(earlierFragments[project.slug] ?? {})
        .filter(([, target]) => target === section.id)
        .map(([alias]) => alias),
    }));
}
