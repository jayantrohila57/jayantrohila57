import { getUpdatesPages, slugFromDoc } from "./source";

export function getReleaseUpdates() {
  return getUpdatesPages()
    .map((doc) => ({
      id: slugFromDoc(doc),
      title: doc.title,
      date: doc.date,
      summary: doc.summary ?? doc.description ?? "",
      project: doc.project,
      links: doc.sources
        .filter((source) => source.type === "release")
        .map((source) => ({
          title: source.id,
          href: `https://github.com/${source.repo}/releases/tag/${source.id}`,
        })),
    }))
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) ||
        b.title.localeCompare(a.title, undefined, { numeric: true }),
    );
}
