export const projectScreenshotSize = { width: 1280, height: 720 } as const;

import type { PortfolioProject } from "@/data/registry/portfolio";
import { getRepositoryRecord } from "./repository-data";

/** Captured demo screenshots live under `public/projects/{slug}.png`. */
export function getProjectScreenshotPath(slug: string): string {
  return `/projects/${slug}.png`;
}

export function projectHasScreenshot(slug: string): boolean {
  return Boolean(
    [
      "lucsum",
      "stats-on-spotify",
      "modelry",
      "feature-kit",
      "codethread-black",
      "loftlancer",
    ].includes(slug),
  );
}

export function getProjectOgImage(project: PortfolioProject): string {
  if (projectHasScreenshot(project.slug)) {
    return getProjectScreenshotPath(project.slug);
  }
  return getProjectPreview(project.slug)?.src ?? "/api/image?type=og";
}

const repositoryPreviewPaths: Readonly<Record<string, string>> = {
  cube: "/projects/repository/cube.png",
  tideview: "/projects/repository/tideview.png",
  "dns-lab": "/projects/repository/dns-lab.png",
  "infra-lab": "/projects/repository/infra-lab.png",
  floci: "/projects/repository/floci.png",
  portcn: "/projects/repository/portcn.png",
  loftlancer: "/projects/repository/loftlancer.png",
  modelry: "/projects/repository/modelry.png",
  jayantrohila57: "/projects/repository/jayantrohila57.png",
  "codethread-black": "/projects/repository/codethread-black.png",
  "stats-on-spotify": "/projects/repository/stats-on-spotify.png",
  lucsum: "/projects/repository/lucsum.png",
  "feature-kit": "/projects/repository/feature-kit.png",
};

export function getProjectPreview(slug: string) {
  if (projectHasScreenshot(slug))
    return {
      src: getProjectScreenshotPath(slug),
      label:
        slug === "loftlancer"
          ? "Public landing page · December 2026"
          : "Application preview",
      kind: "screenshot" as const,
    };
  const repository = getRepositoryRecord(slug);
  const src = repositoryPreviewPaths[slug];
  return repository && src
    ? { src, label: "GitHub repository preview", kind: "repository" as const }
    : null;
}
