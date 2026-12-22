import {
  anchors,
  certificationAnchor,
  directoryGroupAnchor,
  experienceAnchor,
  footerGroupAnchor,
  footerSectionAnchor,
  footerZoneAnchor,
  institutionAnchor,
  technologyAnchor,
} from "./anchors";
import { educationRecords } from "./education-data";
import { experienceRecords } from "./experience-data";
import { linkCategories } from "./link-categories";
import type { NavItem } from "./navigation";
import { footerZones, navigationRegistry } from "./navigation-registry";
import { pageRegistry, relatedPagesLabel } from "./pages";
import { getPublicProjectSections } from "./project-sections";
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
  pageRegistry.experience,
  pageRegistry.education,
  pageRegistry.elsewhere,
  pageRegistry.resume,
  pageRegistry.contact,
]) {
  update(page.nav.href, { text: `${page.eyebrow} ${page.description}` });
}
section(
  "/",
  anchors.homeWork,
  pageRegistry.home.featuredTitle,
  "Home",
  pageRegistry.home.featuredDescription,
);
for (const group of pageRegistry.work.groups)
  section("/work", group.id, group.title, pageRegistry.work.nav.label);
section("/", anchors.homeExplore, pageRegistry.home.navLabel, "Home");
section(
  "/work",
  anchors.workIndex,
  pageRegistry.work.sectionLabel,
  pageRegistry.work.nav.label,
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
const { experience, education } = pageRegistry;
section(
  experience.nav.href,
  anchors.experienceHistory,
  experience.sectionLabel,
  experience.nav.label,
);
for (const item of experienceRecords) {
  section(
    experience.nav.href,
    experienceAnchor(item.organization),
    item.organization,
    experience.nav.label,
    `${item.title} · ${item.period}`,
    item.bullets.join(" "),
  );
}
for (const [id, label, kind] of [
  [anchors.educationDegrees, education.degreesLabel, "degree"],
  [anchors.educationCredentials, education.credentialsLabel, "certification"],
] as const) {
  section(
    education.nav.href,
    id,
    label,
    education.nav.label,
    "",
    educationRecords
      .filter((item) => item.kind === kind)
      .map((item) => [item.credential, item.institution, item.period].join(" "))
      .join(" "),
  );
}
for (const page of [
  pageRegistry.work,
  experience,
  education,
  pageRegistry.resume,
]) {
  section(
    page.nav.href,
    anchors.relatedPages,
    relatedPagesLabel,
    page.nav.label,
  );
}
section(
  "/resume",
  anchors.resumeSkills,
  pageRegistry.resume.skillsLabel,
  "Résumé",
  "",
  resumeData.skills.join(" "),
);

for (const item of educationRecords) {
  if (item.kind === "degree") {
    section(
      education.nav.href,
      institutionAnchor(item.institution),
      item.institution,
      education.nav.label,
      `${item.credential} · ${item.period}`,
    );
    continue;
  }
  section(
    education.nav.href,
    certificationAnchor(item.credential),
    item.credential,
    education.nav.label,
    `${item.institution} · ${item.period}`,
    item.summary,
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
  const content = getPublicProjectSections(project);
  section(
    href,
    anchors.projectFacts,
    pageRegistry.project.factsLabel,
    project.title,
    project.status,
  );
  for (const block of content)
    section(
      href,
      block.id,
      block.title,
      project.title,
      block.body[0],
      block.body.join(" "),
    );
  update(href, {
    context: pageRegistry.work.nav.label,
    text: [
      project.description,
      project.summary,
      project.year,
      project.status,
      ...content.flatMap((block) => block.body),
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
