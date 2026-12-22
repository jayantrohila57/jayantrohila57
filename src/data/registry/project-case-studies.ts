import type { PortfolioProject } from "@/data/registry/portfolio-types";
import type { ProjectCaseStudy } from "@/data/registry/types";
import { getWorkCaseStudy } from "@/data/registry/work";

export type { ProjectCaseStudy } from "@/data/registry/types";

export function getProjectCaseStudy(
  project: PortfolioProject,
): ProjectCaseStudy | undefined {
  return getWorkCaseStudy(project.slug);
}
