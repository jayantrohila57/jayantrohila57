import { anchors } from "./anchors";
import { pageRegistry, relatedPagesLabel } from "./pages";

const item = (id: string, title: string) => ({ id, title });
const related = item(anchors.relatedPages, relatedPagesLabel);
const p = pageRegistry;

// Existing registry labels and fragment IDs are the single source of truth.
export const pageOutlines: Record<string, { id: string; title: string }[]> = {
  "/contact": [
    item(anchors.contactOptions, p.contact.listLabel),
    item(anchors.otherContactChannels, p.contact.otherChannelsLabel),
    item(p.contact.support.id, p.contact.support.title),
  ],
  "/work": [
    item(p.work.sectionId, p.work.sectionLabel),
    ...p.work.groups.map(({ id, title }) => item(id, title)),
    related,
  ],
  "/writing": [
    item(anchors.writingPosts, p.writing.postsLabel),
    item(anchors.writingNotes, p.writing.notesLabel),
    item("release-updates", p.writing.updates.label),
    item(p.writing.sectionId, p.writing.sectionLabel),
    item(anchors.writingCaseStudies, p.writing.caseStudiesLabel),
  ],
  "/about": [
    item(anchors.aboutStrengths, p.about.strengthsLabel),
    item(anchors.aboutLinks, p.about.listLabel),
  ],
  "/experience": [
    item(anchors.experienceHistory, p.experience.sectionLabel),
    related,
  ],
  "/education": [
    item(anchors.educationDegrees, p.education.degreesLabel),
    item(anchors.educationCredentials, p.education.credentialsLabel),
    related,
  ],
  "/resume": [
    item(anchors.resumeSummary, p.resume.summaryLabel),
    item(anchors.resumeDownload, p.resume.download.label),
    item(anchors.resumeSkills, p.resume.skillsLabel),
    item(anchors.resumeProjects, p.resume.projectsLabel),
    related,
  ],
  "/open-source": [
    item("public-repositories", p.openSource.sectionTitle),
    item("merged-contributions", p.openSource.contributionsTitle),
    item("distribution", p.openSource.releasesTitle),
    item("community-contributions", p.openSource.communityTitle),
  ],
};
