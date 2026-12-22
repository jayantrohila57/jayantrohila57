import {
  anchors,
  directoryGroupAnchor,
  experienceAnchor,
  footerGroupAnchor,
  footerSectionAnchor,
  footerZoneAnchor,
  technologyAnchor,
} from "./anchors";
import { linkCategories } from "./link-categories";
import type { NavItem } from "./navigation";
import { footerZones, navigationRegistry } from "./navigation-registry";
import { pageRegistry } from "./pages";
import { resumeData } from "./resume-data";
import { getWritingPages, slugFromDoc } from "./source";
import { getAllWorkProjects } from "./work";

export type SearchEntry = NavItem & { text?: string; context?: string };

const entries = new Map<string, SearchEntry>(
  navigationRegistry.map((entry) => [entry.href, { ...entry }]),
);

function update(
  href: string,
  extra: Pick<SearchEntry, "text" | "context" | "keywords">,
) {
  const current = entries.get(href);
  if (current)
    entries.set(href, {
      ...current,
      ...extra,
      keywords: [...(current.keywords ?? []), ...(extra.keywords ?? [])],
    });
}

function section(
  path: string,
  id: string,
  label: string,
  context: string,
  description = "",
  text?: string,
) {
  const href = `${path}#${id}`;
  entries.set(href, {
    href,
    label,
    context,
    description,
    text,
    parent: path,
    kind: "section",
  });
}

update("/", {
  text: [
    pageRegistry.home.headline,
    ...pageRegistry.home.actions.map((action) => action.label),
  ].join(" "),
});
for (const page of [
  pageRegistry.work,
  pageRegistry.writing,
  pageRegistry.about,
  pageRegistry.elsewhere,
  pageRegistry.resume,
  pageRegistry.contact,
]) {
  update(page.nav.href, { text: `${page.eyebrow} ${page.description}` });
}
section("/", anchors.homeExplore, pageRegistry.home.navLabel, "Home");
section(
  "/work",
  anchors.workIndex,
  pageRegistry.work.sectionLabel,
  "Work",
  pageRegistry.work.description,
);
section(
  "/writing",
  anchors.writingIndex,
  pageRegistry.writing.sectionLabel,
  "Writing",
  pageRegistry.writing.description,
);
section(
  "/about",
  anchors.aboutLinks,
  pageRegistry.about.listLabel,
  "About",
  pageRegistry.about.description,
);
section(
  "/elsewhere",
  anchors.directoryIndex,
  "Browse by category",
  "Elsewhere",
  pageRegistry.elsewhere.description,
);
section(
  "/contact",
  anchors.contactOptions,
  pageRegistry.contact.listLabel,
  "Contact",
);
section(
  "/contact",
  anchors.support,
  pageRegistry.contact.support.title,
  "Contact",
  "GitHub Sponsors and Buy Me a Coffee",
);
section(
  "/resume",
  anchors.resumeDownload,
  pageRegistry.resume.download.label,
  "Résumé",
);
section(
  "/resume",
  anchors.resumeExperience,
  pageRegistry.resume.experienceLabel,
  "Résumé",
);
for (const item of resumeData.experience) {
  section(
    "/resume",
    experienceAnchor(item.organization),
    item.organization,
    "Résumé",
    `${item.title} · ${item.period}`,
  );
}

for (const category of linkCategories) {
  const context = `Elsewhere · ${category.title}`;
  if (entries.has(`/elsewhere#${category.id}`))
    update(`/elsewhere#${category.id}`, { context });
  for (const [id, label] of category.subcategories) {
    const links = navigationRegistry.filter(
      (link) => link.category === category.id && link.subcategory === id,
    );
    if (!links.length) continue;
    section(
      "/elsewhere",
      directoryGroupAnchor(category.id, id),
      label,
      context,
      category.subtitle,
    );
    for (const link of links)
      update(link.href, { context, keywords: [label, category.title] });
  }
}

for (const project of getAllWorkProjects()) {
  const href = `/work/${project.slug}`;
  update(href, {
    context: "Work",
    text: [
      project.description,
      project.summary,
      project.year,
      project.status,
    ].join(" "),
    keywords: project.stack,
  });
  section(
    href,
    anchors.projectLinks,
    pageRegistry.project.linksLabel,
    project.title,
  );
  if (project.links.github && !entries.has(project.links.github))
    entries.set(project.links.github, {
      href: project.links.github,
      label: `${project.title} source`,
      description: "Public project repository",
      context: project.title,
      kind: "external",
    });
  if (project.links.live && !entries.has(project.links.live))
    entries.set(project.links.live, {
      href: project.links.live,
      label: `${project.title} live site`,
      description: "External project link",
      context: project.title,
      kind: "external",
    });
  if (project.stack.length)
    section(
      href,
      anchors.projectStack,
      pageRegistry.project.stackLabel,
      project.title,
      project.stack.join(" · "),
    );
  for (const name of project.stack)
    section(
      href,
      technologyAnchor(name),
      name,
      project.title,
      "Technology stack",
    );
}

for (const article of getWritingPages()) {
  const href = `/writing/${slugFromDoc(article)}`;
  const { headings, contents } = article.structuredData;
  update(href, {
    context: "Writing",
    text: [
      ...headings.map((heading) => heading.content),
      ...contents.map((block) => block.content),
    ].join(" "),
  });
  for (const heading of headings) {
    if (!heading.id) continue;
    const body = contents
      .filter((block) => block.heading === heading.id)
      .map((block) => block.content)
      .join(" ");
    section(
      href,
      heading.id,
      heading.content,
      article.title,
      body.slice(0, 180),
      body,
    );
  }
  section(
    href,
    anchors.articleLinks,
    pageRegistry.article.linksLabel,
    article.title,
  );
}

section("/", anchors.footer, "Footer sitemap", "Site navigation");
for (const zone of footerZones) {
  section("/", footerZoneAnchor(zone.id), zone.label, "Footer");
  for (const group of zone.groups) {
    section(
      "/",
      footerGroupAnchor(group.id),
      group.label,
      `Footer · ${zone.label}`,
    );
    for (const sub of group.sections) {
      section(
        "/",
        footerSectionAnchor(group.id, sub.id),
        sub.label,
        `Footer · ${group.label}`,
      );
    }
  }
}

export const siteSearchIndex: readonly SearchEntry[] = [...entries.values()];
