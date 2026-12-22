import { publicIdentity } from "./identity";

export type ResumeExperience = {
  organization: string;
  title: string;
  period: string;
  location?: string;
  bullets: string[];
};

export const experienceRecords = [
  {
    organization: publicIdentity.employer,
    title: publicIdentity.role,
    period: "18 May 2026 – Present",
    location: "Noida",
    bullets: [
      "Building product interfaces and full-stack features with TypeScript, React, and Next.js on client software engagements.",
      "Own UI implementation, component structure, and API integration for product-facing features.",
    ],
  },
  {
    organization: "Binmile Technologies Pvt. Ltd.",
    title: "Associate Software Developer",
    period: "18 Mar 2024 – 16 Apr 2026",
    location: "Noida",
    bullets: [
      "Shipped production React and Next.js features — forms, tables, REST integration, and responsive UI in a services team.",
      "Built and maintained client-facing UI flows with validation-heavy forms, data tables, filters, and responsive layouts.",
      "Integrated frontend views with backend APIs and handled loading, error, and empty states.",
    ],
  },
  {
    organization: "Teevro Solutions Pvt. Ltd.",
    title: "Full Stack Development Intern",
    period: "24 Jan 2023 – 30 Apr 2023",
    bullets: [
      "Structured full-stack internship — web application patterns alongside a product team.",
    ],
  },
  {
    organization: "Braeon Technocrats Pvt. Ltd.",
    title: "Software Developer – Trainee",
    period: "Jul 2021 – Oct 2021",
    bullets: [
      "ServiceNow administration and development during a trainee software role.",
    ],
  },
] satisfies ResumeExperience[];
