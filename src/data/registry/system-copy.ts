export const systemCopy = {
  notFound: {
    code: "404",
    title: "Page not found",
    description: "This page may have moved, or the address may be incorrect.",
    home: "Back to home",
    explore: "Browse projects",
  },
  error: {
    code: "Something went wrong",
    title: "We couldn’t load this page",
    description:
      "Try again. If the problem continues, return home and choose another page.",
    retry: "Try again",
    home: "Back to home",
  },
  loading: "Loading page…",
  offline: {
    title: "You’re offline",
    description:
      "Some content may be unavailable until your connection returns.",
  },
} as const;
