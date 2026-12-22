/** Public publisher and registry snapshots, reviewed 22 December 2026. */
export const distributionSnapshotDate = "2026-12-22";
export const distributionRecords = [
  {
    slug: "portcn",
    title: "Portcn",
    platform: "npm",
    href: "https://www.npmjs.com/package/portcn",
    version: "0.7.0",
    releasedOn: "2026-11-25",
    installCommand: "npm install -g portcn",
    requirement: "Node.js 22+",
    license: "MIT",
    metric: {
      value: 2300,
      label: "downloads",
      period: "Nov 21 – Dec 20, 2026",
    },
    evidenceHref:
      "https://api.npmjs.org/downloads/point/2026-11-21:2026-12-20/portcn",
  },
  {
    slug: "tideview",
    title: "Tideview",
    platform: "npm",
    href: "https://www.npmjs.com/package/tideview",
    version: "0.1.0",
    releasedOn: "2026-12-04",
    installCommand: "npm install -g tideview",
    requirement: "Node.js 20.11+",
    license: "MIT",
    metric: { value: 792, label: "downloads", period: "Nov 21 – Dec 20, 2026" },
    evidenceHref:
      "https://api.npmjs.org/downloads/point/2026-11-21:2026-12-20/tideview",
  },
  {
    slug: "codethread-black",
    title: "CodeThread Black",
    platform: "Visual Studio Marketplace",
    href: "https://marketplace.visualstudio.com/items?itemName=JayantRohila.codethread-black",
    version: "2.2.6",
    releasedOn: "2024-08-19",
    installCommand: "code --install-extension JayantRohila.codethread-black",
    requirement: "Visual Studio Code",
    license: "Apache-2.0",
    metric: { value: 2342, label: "installs", period: "As of Dec 22, 2026" },
    evidenceHref:
      "https://marketplace.visualstudio.com/items?itemName=JayantRohila.codethread-black",
  },
] as const;

export const communityRecords = [
  {
    id: "sanity-nextjs-netlify",
    title: "Sanity + Next.js on Netlify",
    platform: "Stack Overflow",
    publishedOn: "2023-08-23",
    href: "https://stackoverflow.com/a/76960121",
    description:
      "Shared a deployment workaround for serving Sanity Studio at a dedicated path on Netlify. This is a historical answer, not current deployment documentation.",
  },
] as const;

export function getDistributionRecord(slug: string) {
  return distributionRecords.find((record) => record.slug === slug);
}
