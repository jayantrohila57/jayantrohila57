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
  toolGroupAnchor,
} from "./anchors";
import {
  contributionRecords,
  getProjectContributions,
} from "./contribution-data";
import { communityRecords, distributionRecords } from "./distribution-data";
import { educationRecords } from "./education-data";
import { experienceRecords } from "./experience-data";
import {
  freelanceProcess,
  freelanceProcessIntro,
  freelanceServices,
} from "./freelance";
import { legalPages } from "./legal";
import { directoryLinkCategories } from "./link-categories";
import type { NavItem } from "./navigation";
import { footerZones, navigationRegistry } from "./navigation-registry";
import {
  newsletterCopy,
  pageRegistry,
  relatedPagesLabel,
  siteCallToAction,
} from "./pages";
import { personalPage } from "./personal";
import { engineeringPractices, getPublicToolGroups } from "./profile-content";
import { getPublicProjectSections } from "./project-sections";
import { getRepositoryRecord, repositoryRecords } from "./repository-data";
import { resumeData } from "./resume-data";
import { getSkillGroups, skillsPage } from "./skills";
import { getWritingPages, slugFromDoc } from "./source";
import { getReleaseUpdates } from "./updates";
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
section(
  "/",
  anchors.homeExplore,
  pageRegistry.home.navLabel,
  "Home",
  pageRegistry.home.explore.intro,
  [
    pageRegistry.home.explore.writingDescription,
    pageRegistry.home.explore.openSourceDescription,
    ...pageRegistry.home.links.map(
      (link) => `${link.label} ${link.description}`,
    ),
  ].join(" "),
);
const engineeringText = engineeringPractices
  .map(({ title, description }) => `${title} ${description}`)
  .join(" ");
section(
  "/",
  anchors.homeServices,
  pageRegistry.home.servicesTitle,
  "Home",
  pageRegistry.home.servicesDescription,
  freelanceServices
    .map(({ title, description, deliverables }) =>
      [title, description, ...deliverables].join(" "),
    )
    .join(" "),
);
section(
  "/",
  anchors.homeEngineering,
  pageRegistry.home.engineeringTitle,
  "Home",
  freelanceProcessIntro,
  freelanceProcess
    .map(({ phase, title, description, checkpoints, outcome }) =>
      [phase, title, description, ...checkpoints, outcome].join(" "),
    )
    .join(" "),
);
section(
  "/",
  anchors.homeWorkflow,
  pageRegistry.home.workflowCta.title,
  "Home",
  pageRegistry.home.workflowCta.description,
  [
    pageRegistry.home.workflowCta.eyebrow,
    pageRegistry.home.workflowCta.primary.label,
    pageRegistry.home.workflowCta.secondary.label,
  ].join(" "),
);
section(
  "/",
  anchors.homeTools,
  pageRegistry.home.toolsTitle,
  "Home",
  "",
  getPublicToolGroups()
    .map(({ title, description, capabilities, tools }) =>
      [
        title,
        description,
        ...capabilities,
        ...tools.map(({ label }) => label),
      ].join(" "),
    )
    .join(" "),
);
for (const group of getPublicToolGroups())
  section(
    "/",
    toolGroupAnchor(group.id),
    group.title,
    pageRegistry.home.toolsTitle,
    group.description,
    [...group.capabilities, ...group.tools.map((tool) => tool.label)].join(" "),
  );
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
  engineeringText,
);
section(
  "/writing",
  anchors.writingNotes,
  pageRegistry.writing.notesLabel,
  "Writing",
);
section(
  "/writing",
  anchors.writingPosts,
  pageRegistry.writing.postsLabel,
  "Writing",
);
section(
  "/writing",
  anchors.writingCaseStudies,
  pageRegistry.writing.caseStudiesLabel,
  "Writing",
);
section(
  "/about",
  anchors.aboutStrengths,
  pageRegistry.about.strengthsLabel,
  "About",
  "",
  pageRegistry.about.strengths.join(" "),
);
section(
  "/resume",
  anchors.resumeSummary,
  pageRegistry.resume.summaryLabel,
  "Résumé",
  "",
  resumeData.summary,
);
section(
  "/resume",
  anchors.resumeProjects,
  pageRegistry.resume.projectsLabel,
  "Résumé",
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
  pageRegistry.contact.contactNote,
);
section(
  "/contact",
  anchors.otherContactChannels,
  pageRegistry.contact.otherChannelsLabel,
  "Contact",
  "Telegram, Instagram, X / Twitter, GitHub",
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
    [
      item.website,
      item.location,
      item.employmentType,
      ...item.stack,
      ...item.bullets,
    ].join(" "),
  );
  entries.set(item.website, {
    href: item.website,
    label: `${item.organization} · Website`,
    context: experience.nav.label,
    description: item.title,
    parent: experience.nav.href,
    kind: "external",
  });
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

for (const category of directoryLinkCategories) {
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

for (const link of navigationRegistry.filter(
  (entry) => entry.category === "activity",
)) {
  update(link.href, {
    context:
      link.subcategory === "releases"
        ? "Updates · Releases"
        : "Open source · Merged contributions",
  });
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
      getRepositoryRecord(project.slug)?.license,
      getRepositoryRecord(project.slug)?.language,
      ...(getRepositoryRecord(project.slug)?.topics ?? []),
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
  if (project.references?.length) {
    section(
      href,
      anchors.projectReferences,
      pageRegistry.project.referencesLabel,
      project.title,
      "Public documentation and implementation evidence",
      project.references
        .map((ref) => [ref.label, ref.description].filter(Boolean).join(" "))
        .join(" · "),
    );
    for (const ref of project.references) {
      if (!entries.has(ref.href))
        entries.set(ref.href, {
          href: ref.href,
          label: ref.label,
          description: ref.description ?? "Public project documentation",
          parent: href,
          context: project.title,
          kind: "external",
        });
    }
  }
  const contributions = getProjectContributions(project.slug);
  if (contributions.length)
    section(
      href,
      "development-activity",
      pageRegistry.project.contributionsLabel,
      project.title,
      "",
      contributions.map((item) => item.title).join(" "),
    );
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
  if (article.references?.length) {
    section(
      href,
      anchors.articleReferences,
      pageRegistry.article.referencesLabel,
      article.title,
      "",
      article.references
        .map((reference) => `${reference.label} ${reference.href}`)
        .join(" "),
    );
  }
  section(
    href,
    anchors.articleLinks,
    pageRegistry.article.linksLabel,
    article.title,
  );
}

section(
  "/",
  anchors.collaboration,
  siteCallToAction.title,
  "Contact",
  siteCallToAction.description,
  "Collaborate get in touch email call phone WhatsApp LinkedIn Telegram Instagram Twitter GitHub résumé",
);
section(
  "/",
  anchors.newsletter,
  newsletterCopy.title,
  "Newsletter",
  newsletterCopy.description,
  "Subscribe email newsletter project updates",
);
for (const page of [legalPages.terms, legalPages.privacy]) {
  update(page.nav.href, { text: page.description });
  for (const entry of page.sections)
    section(
      page.nav.href,
      entry.id,
      entry.title,
      page.nav.label,
      "",
      entry.body.join(" "),
    );
}
update(legalPages.subscriptions.nav.href, {
  text: legalPages.subscriptions.description,
});
update(personalPage.nav.href, { text: personalPage.description });
for (const group of personalPage.sections)
  section(
    personalPage.nav.href,
    group.id,
    group.title,
    personalPage.nav.label,
    "",
    group.items.map((item) => `${item.title} ${item.description}`).join(" "),
  );
update(pageRegistry.updates.nav.href, {
  text: pageRegistry.updates.description,
});
for (const item of getReleaseUpdates()) {
  section(
    pageRegistry.updates.nav.href,
    item.id,
    item.title,
    "Updates",
    item.summary,
    item.date,
  );
}
update(skillsPage.nav.href, { text: skillsPage.description });
for (const group of getSkillGroups()) {
  section(
    skillsPage.nav.href,
    group.id,
    group.title,
    skillsPage.nav.label,
    "",
    group.skills.map((item) => item.title).join(" "),
  );
  for (const skill of group.skills)
    section(
      skillsPage.nav.href,
      skill.id,
      skill.title,
      group.title,
      skill.listed ? skillsPage.profileLabel : skillsPage.projectLabel,
      skill.evidence.map((item) => item.label).join(" "),
    );
}
update(pageRegistry.openSource.nav.href, {
  text: pageRegistry.openSource.description,
});
for (const repository of repositoryRecords)
  section(
    pageRegistry.openSource.nav.href,
    `repository-${repository.slug}`,
    repository.name,
    "Open source",
    repository.license ?? "Public repository",
    [
      repository.language,
      repository.createdOn,
      repository.lastPushOn,
      ...repository.topics,
    ].join(" "),
  );
section(
  pageRegistry.openSource.nav.href,
  "merged-contributions",
  pageRegistry.openSource.contributionsTitle,
  "Open source",
  pageRegistry.openSource.contributionsDescription,
  contributionRecords.map((item) => item.title).join(" "),
);
section(
  pageRegistry.openSource.nav.href,
  "distribution",
  pageRegistry.openSource.releasesTitle,
  "Open source",
  "Published versions, install commands and registry metrics",
  distributionRecords
    .map((record) =>
      [
        record.title,
        record.platform,
        record.version,
        record.installCommand,
        record.requirement,
        record.metric.label,
      ].join(" "),
    )
    .join(" "),
);
section(
  pageRegistry.openSource.nav.href,
  "community-contributions",
  pageRegistry.openSource.communityTitle,
  "Open source",
  "Community answers and public developer contributions",
  communityRecords
    .map((entry) => [entry.title, entry.platform, entry.description].join(" "))
    .join(" "),
);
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
