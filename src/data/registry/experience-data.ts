import { publicIdentity } from "./identity";

export type ResumeExperience = {
  organization: string;
  title: string;
  period: string;
  website: string;
  current: boolean;
  location: string;
  stack: string[];
  employmentType: "Full-time" | "Internship";
  bullets: string[];
};

// Role descriptions and employment types checked against the full LinkedIn Experience view.
// Archived exact dates and the user-confirmed Remote labels remain authoritative.
export const experienceRecords = [
  {
    organization: publicIdentity.employer,
    title: publicIdentity.role,
    period: "18 May 2026 – Present",
    website: "https://aiqmen.ai/",
    current: true,
    employmentType: "Full-time",
    location: "Noida · On-site",
    stack: ["TypeScript", "React", "Next.js", "REST APIs"],
    bullets: [
      "Build full-stack web products using TypeScript, React, and Next.js on client engagements.",
      "Deliver product features end to end, from the interface through API integration.",
      "Take ownership of UI implementation and the structure of reusable components.",
      "Connect frontend views to REST APIs across client engagements.",
      "Use TypeScript, React, and Next.js in day-to-day development.",
    ],
  },
  {
    organization: "Binmile Technologies Pvt. Ltd.",
    title: "Associate Software Developer",
    period: "18 Mar 2024 – 16 Apr 2026",
    website: "https://binmile.com/",
    current: false,
    employmentType: "Full-time",
    location: "Noida · On-site",
    stack: ["TypeScript", "React", "Next.js", "REST APIs", "Git"],
    bullets: [
      "Joined as a trainee on 18 Mar 2024 and advanced to Associate Software Developer on 17 Jun 2024.",
      "Delivered production web features in a product engineering services team using React, Next.js, and REST APIs.",
      "Built and maintained client-facing UI flows with validation-heavy forms, data tables, filters, and responsive layouts.",
      "Integrated frontend views with backend APIs and handled loading, error, and empty states.",
      "Collaborated with designers and backend engineers to deliver features in sprints.",
    ],
  },
  {
    organization: "Teevro Solutions Pvt. Ltd.",
    title: "Full Stack Development Intern",
    period: "24 Jan 2023 – 30 Apr 2023",
    website: "https://teevro.com/",
    current: false,
    employmentType: "Internship",
    location: "Remote",
    stack: ["JavaScript", "React"],
    bullets: [
      "Completed a structured full-stack development internship alongside a product team.",
      "Learned application patterns across the frontend and backend.",
      "Built web interfaces using JavaScript and React.",
    ],
  },
  {
    organization: "Braeon Technocrats Pvt. Ltd.",
    title: "ServiceNow Administration & Development",
    period: "Jul 2021 – Oct 2021",
    website: "https://braeontech.com/",
    current: false,
    employmentType: "Internship",
    location: "Remote",
    stack: ["ServiceNow"],
    bullets: [
      "Trained in ServiceNow administration and development as an intern.",
      "Developed skills in managing and building applications within the ServiceNow ecosystem.",
    ],
  },
] satisfies ResumeExperience[];
