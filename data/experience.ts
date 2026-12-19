export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  isCurrent: boolean;
  focus: string[];
  summary?: string;
}

export const experiences: ExperienceEntry[] = [
  {
    id: "nqb8-group",
    company: "NQB8 Group Limited",
    role: "Frontend Developer / Senior Frontend Engineer",
    period: "October 2021 – Present",
    isCurrent: true,
    summary:
      "Building and maintaining React and Next.js interfaces for customer-facing workflows, role-based enterprise dashboards, and multi-application frontend architectures.",
    focus: [
      "Enterprise application & dashboard development",
      "Multi-application frontend architecture & shared UI systems",
      "Dynamic routing, SSR/ISR & performance optimisation",
      "REST API integration with robust UI states",
      "Automated testing (Jest & React Testing Library)",
      "Code reviews, debugging & mentoring teammates",
    ],
  },
  {
    id: "bigfix-integrated",
    company: "BigFix Integrated Technologies",
    role: "Frontend Developer",
    period: "August 2020 – September 2021",
    isCurrent: false,
    summary:
      "Translated product requirements into functional application interfaces across two distinct software products.",
    focus: [
      "HMV Travels — hotel and flight search & booking web application",
      "IsiroApps — small-business accounting software dashboard UI",
    ],
  },
];
