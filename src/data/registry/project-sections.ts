import type { PortfolioProject } from "./portfolio-types";

export type PublicProjectSection = {
  id: string;
  title: string;
  body: readonly string[];
  list?: boolean;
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
  return [...sections, ...project.sections].filter(
    (section) => section.body.length > 0,
  );
}
