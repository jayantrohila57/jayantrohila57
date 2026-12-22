/** Public identity fields shared across the site, navigation, résumé and metadata. */
export const publicIdentity = {
  name: "Jayant Rohila",
  role: "Product Engineer",
  headline: "Product Engineer: React/Next.js, full-stack, AI features",
  employer: "aiQmen Designs & Technologies Pvt. Ltd.",
  location: "Noida, India",
  siteUrl: "https://jayantrohila.com",
  contactEmail: "jrohila55@gmail.com",
  contactPhone: "+917500310305",
  contactPhoneDisplay: "+91 75003 10305",
  social: {
    github: "https://github.com/jayantrohila57",
    linkedin: "https://www.linkedin.com/in/jayant-rohila/",
    hackerrank: "https://www.hackerrank.com/profile/jayantrohila57",
  },
} as const;

export function identityPageTitle(title: string) {
  return `${title} · ${publicIdentity.name}`;
}
