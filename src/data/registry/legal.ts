import { publicIdentity } from "./identity";
import type { NavItem } from "./navigation";

export const termsNav = {
  label: "Terms & conditions",
  href: "/terms",
  description: "Terms for using this portfolio",
  parent: "/",
  kind: "page",
} as const satisfies NavItem;

export const privacyNav = {
  label: "Privacy policy",
  href: "/privacy",
  description: "How this website handles information",
  parent: "/",
  kind: "page",
} as const satisfies NavItem;

export const subscriptionsNav = {
  label: "Manage subscription",
  href: "/subscriptions",
  description: "Manage your newsletter preferences",
  parent: "/",
  kind: "page",
  keywords: ["newsletter", "unsubscribe", "email", "subscription"],
} as const satisfies NavItem;

export const rssNav = {
  label: "RSS feed",
  href: "/rss.xml",
  description: "Follow new engineering articles in your feed reader",
  kind: "file",
  parent: "/writing",
} as const satisfies NavItem;

export const legalLinks = [termsNav, privacyNav, subscriptionsNav] as const;

export const legalPages = {
  terms: {
    nav: termsNav,
    eyebrow: "Website / Terms",
    description:
      "How you may use this portfolio, its articles, and public resources.",
    sections: [
      {
        id: "use",
        title: "Use of this website",
        body: [
          "This is Jayant Rohila’s personal portfolio, intended for learning about my work, projects, and writing. Please use it lawfully and avoid disrupting the site, abusing its forms, or attempting to access private information.",
        ],
      },
      {
        id: "content",
        title: "Content & ownership",
        body: [
          "Original portfolio text and artwork belong to their respective owners. Open-source projects are governed by their own repository licences. Third-party names, logos, and trademarks remain the property of their owners.",
        ],
      },
      {
        id: "external-links",
        title: "External services",
        body: [
          "Links to other websites are provided for convenience. Their content, availability, and policies are controlled by their respective operators.",
        ],
      },
      {
        id: "availability",
        title: "Information & availability",
        body: [
          "I aim to keep this portfolio accurate and up to date, but content may change, links may stop working, and examples may not suit every circumstance. Nothing here constitutes an offer of employment or a service agreement.",
        ],
      },
      {
        id: "contact",
        title: "Questions",
        body: [
          `If you have a question about these terms, contact ${publicIdentity.contactEmail}.`,
        ],
      },
    ],
  },
  privacy: {
    nav: privacyNav,
    eyebrow: "Website / Privacy",
    description:
      "What information the website uses, why it uses it, and your choices.",
    sections: [
      {
        id: "data-collected",
        title: "Information you provide",
        body: [
          "If you subscribe to updates, the site records the email address you provide and the time of your request. If you contact me through email or another service, the information you choose to share is received through that service.",
        ],
      },
      {
        id: "usage",
        title: "How information is used",
        body: [
          "Newsletter signups are intended for project and writing updates. Contact details are used to respond to inquiries. The public portfolio registry does not include subscriber records.",
        ],
      },
      {
        id: "preferences",
        title: "Cookies & browser storage",
        body: [
          "Your browser stores your selected appearance to remember light, dark, or system mode. A private subscription-management cookie lets the same browser manage a signup without exposing the subscriber list.",
        ],
      },
      {
        id: "analytics",
        title: "Optional analytics",
        body: [
          "If you choose Allow analytics, Google Analytics (including Google Tag Manager where configured) and optionally Vercel Web Analytics may receive page visits, basic device and browser information, referring site, and limited interactions including navigation and link selections, site-search opening and the selected public result, résumé downloads, contact-link type, newsletter signup success, theme selection, section expansion/collapse, section-link copies and coarse scroll milestones. Link targets are restricted to this website’s known public pages and section identifiers or listed public external website paths. The website does not send newsletter email addresses, phone numbers, contact-link values, search terms, typed text, URL query strings, or other form values as analytics event parameters.",
          "Analytics and advertising storage are denied by default. Google tags are not loaded before analytics consent; advertising and personalized advertising are not enabled. Change your preference any time using Cookie settings in the footer. Withdrawal stops future measurement on this site and removes accessible Google Analytics cookies; it does not automatically erase previously collected data.",
        ],
      },
      {
        id: "third-party",
        title: "Hosting & external links",
        body: [
          "Hosting infrastructure may process ordinary request information to serve and protect the site. External platforms have their own privacy policies. When opening an external link, the destination may receive information from your browser.",
        ],
      },
      {
        id: "choices",
        title: "Your choices",
        body: [
          `You can manage a newsletter signup from the browser used to subscribe, or contact ${publicIdentity.contactEmail} for assistance, access, correction, or removal requests.`,
        ],
      },
    ],
  },
  subscriptions: {
    nav: subscriptionsNav,
    eyebrow: "Website / Newsletter",
    description:
      "Review your newsletter subscription or stop receiving updates.",
    sectionTitle: "Your subscription",
    noSession:
      "There is no manageable subscription from this browser. Subscribe below, or contact me to manage an existing signup from another device.",
    pending: "You have requested project and writing updates.",
    optedOut: "Your subscription has been cancelled.",
    unsubscribe: "Unsubscribe",
    contact: "Contact for help",
  },
} as const;
