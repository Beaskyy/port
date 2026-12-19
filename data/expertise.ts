export interface ExpertiseCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  focusLabel: string;
  skills: string[];
}

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: "frontend-engineering",
    index: "01",
    title: "Frontend Engineering & UI",
    summary:
      "Translating product requirements and Figma designs into resilient, responsive interfaces using React, Next.js, strict TypeScript, and modern styling systems.",
    focusLabel: "UI Architecture & Craft",
    skills: [
      "React.js",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "SCSS & Bootstrap",
      "Material UI",
      "shadcn/ui",
      "Headless UI",
    ],
  },
  {
    id: "state-and-data",
    index: "02",
    title: "State Management & Data",
    summary:
      "Structuring predictable client state, server-cache synchronization, and resilient REST/GraphQL API boundaries with complete loading, error, and empty states.",
    focusLabel: "Data Flow & Synchronization",
    skills: [
      "Redux",
      "TanStack Query",
      "React Context API",
      "REST APIs",
      "GraphQL",
    ],
  },
  {
    id: "architecture-engineering",
    index: "03",
    title: "Architecture & Performance",
    summary:
      "Designing multi-app systems, shared design systems, rendering strategies, and accessible, fast foundations built to scale with engineering teams.",
    focusLabel: "Systems, SSR & Speed",
    skills: [
      "Component-driven architecture",
      "Design systems",
      "SSR / SSG / ISR",
      "Dynamic routing & code splitting",
      "Lazy loading & image optimization",
      "Performance optimisation & caching",
      "Responsive design & Figma implementation",
      "Accessibility",
    ],
  },
  {
    id: "testing-quality",
    index: "04",
    title: "Testing & Quality",
    summary:
      "Protecting production reliability through automated unit, component, and integration tests alongside thorough debugging and high-bar code reviews.",
    focusLabel: "Confidence & Maintainability",
    skills: [
      "Jest",
      "React Testing Library",
      "Unit testing",
      "Component testing",
      "Integration testing",
      "Code reviews & debugging",
    ],
  },
  {
    id: "tools-platforms",
    index: "05",
    title: "Tools, Platforms & Backend Familiarity",
    summary:
      "Collaborating across version control, design handoff, authentication, edge deployments, and full-stack API boundaries.",
    focusLabel: "Workflow & Full-Stack Context",
    skills: [
      "Git & Bitbucket",
      "Vercel & npm",
      "Figma",
      "Clerk & JWT authentication",
      "Node.js & Express.js",
      "MongoDB, PostgreSQL & Prisma",
    ],
  },
];
