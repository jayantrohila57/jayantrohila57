export const linkCategories = [
  {
    id: "professional",
    title: "Professional",
    subtitle: "Work profiles and ways to connect",
    icon: "professional",
    subcategories: [
      ["career", "Career & portfolio"],
      ["developer-profiles", "Developer profiles"],
    ],
  },
  {
    id: "social",
    title: "Social & media",
    subtitle: "Social profiles and things I share",
    icon: "social",
    subcategories: [
      ["social-profiles", "Social profiles"],
      ["media", "Music & inspiration"],
      ["video", "Video & stories"],
      ["communities", "Messaging & communities"],
    ],
  },
  {
    id: "support",
    title: "Support my work",
    subtitle: "Ways to support my open-source projects",
    icon: "support",
    subcategories: [["funding", "Open-source funding"]],
  },
  {
    id: "open-source",
    title: "Projects & open source",
    subtitle: "Source code, demos, and packages",
    icon: "openSource",
    subcategories: [
      ["repositories", "Repositories"],
      ["live-demos", "Live demos"],
      ["packages", "Packages & extensions"],
    ],
  },
  {
    id: "writing",
    title: "Writing & posts",
    subtitle: "Articles, engineering notes, and public posts",
    icon: "writing",
    subcategories: [
      ["writing-profiles", "Writing profiles"],
      ["published-posts", "LinkedIn posts"],
    ],
  },
  {
    id: "activity",
    title: "Project activity",
    subtitle: "Selected releases and pull requests",
    icon: "activity",
    subcategories: [
      ["releases", "Releases"],
      ["pull-requests", "Pull requests"],
    ],
  },
] as const;

/** Activity belongs on project and release pages, not the external links directory. */
export const directoryLinkCategories = linkCategories.filter(
  (category) => category.id !== "activity",
);

export type LinkCategory = (typeof linkCategories)[number]["id"];

export type PublicLink = {
  [Category in LinkCategory]: {
    title: string;
    href: string;
    category: Category;
    subcategory: Extract<
      (typeof linkCategories)[number],
      { id: Category }
    >["subcategories"][number][0];
    detail: string;
  };
}[LinkCategory];
