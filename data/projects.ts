export type ProjectKind =
  | "Shipped Production"
  | "Shipped Web App"
  | "Conceptual Product";

export type ProjectPreviewVariant =
  | "odel-architecture"
  | "send24-logistics"
  | "deaf-access"
  | "venspace-ui"
  | "maakleans-ops";

export interface SecondaryMedia {
  src: string;
  alt: string;
  label: string;
  url?: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  category: string;
  kind: ProjectKind;
  shortDescription: string;
  highlights: string[];
  techStack: string[];
  contribution: string;
  challenges: string[];
  architectureDecisions: string[];
  outcomes: string[];
  liveUrl?: string;
  secondaryUrl?: {
    label: string;
    href: string;
  };
  /**
   * Drop a real screenshot into `public/images/projects/` and set this path
   * to pair the live product visual with the interactive architecture inspector.
   */
  screenshot: string | null;
  screenshotLabel?: string;
  screenshotAlt: string;
  secondaryScreenshot?: SecondaryMedia;
  previewVariant: ProjectPreviewVariant;
  featured: boolean;
}

export const projects: ProjectItem[] = [
  {
    slug: "odel-superspace",
    index: "01",
    title: "ODEL / Superspace",
    category: "Enterprise EdTech / Multi-Application Platform",
    kind: "Shipped Production",
    liveUrl: "https://odel.cloud/",
    secondaryUrl: {
      label: "superspaceapp.com",
      href: "https://superspaceapp.com/",
    },
    shortDescription:
      "Contributed to the development and evolution of a large educational technology and space-booking ecosystem comprising multiple interconnected applications.",
    highlights: [
      "Consolidation of 17 dashboard applications into 4 repositories + shared design-system repo.",
      "Role-specific dashboards across admissions, student admin, finance, exams, research & operations.",
      "Shared design system architecture and reusable frontend components.",
      "Service-oriented product architecture with defined backend interfaces.",
      "Improved consistency and maintainability across products.",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
      "Design Systems",
      "REST APIs",
    ],
    contribution:
      "Worked on role-specific dashboard experiences spanning admissions, student administration, finance, examinations, research, and institutional operations, while contributing to consolidating 17 dashboard applications into four application repositories plus a shared design-system repository.",
    challenges: [
      "Seventeen separate dashboard applications created duplicated UI patterns, inconsistent user experiences, and heavy maintenance overhead.",
      "Supporting distinct role-based application experiences across interconnected workflows without fragmenting the codebase.",
      "Coordinating frontend applications communicating with distinct backend services inside a service-oriented product architecture.",
    ],
    architectureDecisions: [
      "Consolidated 17 individual dashboard applications into four cohesive application repositories alongside a dedicated shared design-system repository.",
      "Established reusable UI patterns and shared component contracts to keep data-dense dashboards consistent across teams.",
      "Structured role-based layouts and typed service interfaces so each frontend app communicates cleanly with backend services.",
    ],
    outcomes: [
      "17 individual dashboard applications consolidated into 4 application repositories + 1 shared design-system repository.",
      "Improved visual consistency, developer velocity, and long-term maintainability across connected products.",
    ],
    screenshot: "/images/projects/odel-cloud.jpg",
    screenshotLabel: "odel.cloud",
    screenshotAlt:
      "Screenshot of ODEL institutional learning platform at odel.cloud",
    secondaryScreenshot: {
      src: "/images/projects/superspace.jpg",
      alt: "Screenshot of Superspace booking platform at superspaceapp.com",
      label: "superspaceapp.com",
      url: "https://superspaceapp.com/",
    },
    previewVariant: "odel-architecture",
    featured: true,
  },
  {
    slug: "send24",
    index: "02",
    title: "Send24",
    category: "Logistics / Digital Operations",
    kind: "Shipped Production",
    liveUrl: "https://send24.co/",
    shortDescription:
      "Developed frontend experiences for a logistics and delivery platform using Next.js.",
    highlights: [
      "Next.js App Router.",
      "Server-side rendering and incremental static regeneration.",
      "REST API integration.",
      "State management with Redux and Context API.",
      "Dynamic routing and application performance improvements.",
      "Approximately 40% improvement in page-load performance.",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Redux",
      "React Context API",
      "REST APIs",
    ],
    contribution:
      "Engineered customer-facing and administrative frontend workflows with Next.js App Router, combining SSR/ISR rendering strategies, REST endpoint integration, Redux and Context API state management, and dynamic routing optimisations.",
    challenges: [
      "Slow initial page loads and heavy client-side routing overhead impacting logistics workflows.",
      "Coordinating asynchronous REST API data with operational state across Redux and Context API.",
      "Choosing the right rendering strategy per route—balancing dynamic operational freshness with fast page delivery.",
    ],
    architectureDecisions: [
      "Adopted Next.js App Router with deliberate Server-Side Rendering (SSR) and Incremental Static Regeneration (ISR) boundaries.",
      "Streamlined dynamic routing and data-fetching patterns to eliminate redundant client payloads.",
      "Scoped global logistics state in Redux while keeping localized UI and session contexts cleanly isolated.",
    ],
    outcomes: [
      "Approximately 40% improvement in page-load performance.",
      "Faster route transitions and cleaner separation between server-rendered views and interactive operational state.",
    ],
    screenshot: "/images/projects/send24.jpg",
    screenshotLabel: "send24.co",
    screenshotAlt:
      "Screenshot of Send24 logistics and hub services platform at send24.co",
    previewVariant: "send24-logistics",
    featured: true,
  },
  {
    slug: "deaf-access-foundation",
    index: "03",
    title: "Deaf Access Foundation",
    category: "Nonprofit / Accessibility",
    kind: "Shipped Production",
    liveUrl: "https://deafaccessfoundation.com",
    shortDescription:
      "Contributed to a digital platform for an organisation focused on deaf accessibility and inclusion.",
    highlights: [
      "Responsive frontend implementation.",
      "Accessible and intuitive user interfaces.",
      "Modern web development practices.",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Accessibility",
    ],
    contribution:
      "Implemented responsive frontend interfaces built around clarity, semantic markup, keyboard accessibility, and intuitive navigation to support deaf accessibility and inclusion.",
    challenges: [
      "Ensuring information architecture and interactive controls remain clear, high-contrast, and navigable across assistive contexts.",
      "Adapting multi-section editorial and programme content cleanly across mobile and desktop screens.",
    ],
    architectureDecisions: [
      "Built on semantic HTML landmarks, disciplined heading hierarchy, and predictable keyboard focus states.",
      "Applied responsive typography and fluid spacing to preserve readability on every viewport.",
    ],
    outcomes: [
      "Shipped live nonprofit platform at deafaccessfoundation.com advancing accessibility and inclusion.",
    ],
    screenshot: "/images/projects/deaf-access-foundation.jpg",
    screenshotLabel: "deafaccessfoundation.com",
    screenshotAlt:
      "Screenshot of Deaf Access Foundation accessible web platform at deafaccessfoundation.com",
    previewVariant: "deaf-access",
    featured: true,
  },
  {
    slug: "venspace",
    index: "04",
    title: "Venspace",
    category: "Web Application / Product Development",
    kind: "Shipped Web App",
    liveUrl: "https://venspace.co/",
    shortDescription:
      "A modern application interface focused on delivering a polished user experience.",
    highlights: [
      "Frontend application development.",
      "Responsive UI implementation.",
      "Reusable component architecture.",
      "Backend API integration work.",
    ],
    techStack: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "REST APIs",
      "Responsive UI",
    ],
    contribution:
      "Implemented frontend interfaces and reusable UI components, focusing on responsive layouts and a maintainable structure while coordinating with backend API work.",
    challenges: [
      "Structuring a growing interface so new product views could be shipped without breaking visual or behavioural consistency.",
      "Handling asynchronous API loading, error states, and responsive breakpoints gracefully.",
    ],
    architectureDecisions: [
      "Created a clean component hierarchy separating presentational primitives from API-connected containers.",
      "Standardized responsive layout patterns and interaction states across desktop and mobile flows.",
    ],
    outcomes: [
      "Delivered a polished, responsive web application backed by clean component architecture and reliable API integration.",
    ],
    screenshot: "/images/projects/venspace.jpg",
    screenshotLabel: "venspace.co",
    screenshotAlt:
      "Screenshot of Venspace creative spaces platform at venspace.co",
    previewVariant: "venspace-ui",
    featured: false,
  },
  {
    slug: "maakleans",
    index: "05",
    title: "Maakleans",
    category: "Business Operations / SaaS",
    kind: "Conceptual Product",
    liveUrl: "https://maakleans.vercel.app/",
    shortDescription:
      "A digital platform conceptualised to streamline dry-cleaning business operations.",
    highlights: [
      "Order management workflows.",
      "Customer management.",
      "Operational tracking.",
      "Business process automation.",
      "Modern dashboard experience.",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Dashboard Architecture",
    ],
    contribution:
      "Conceptualised and built the customer-facing showcase and product workflows for dry-cleaning order intake, pickup scheduling, customer records, and operational tracking.",
    challenges: [
      "Modeling multi-stage garment processing—from pickup scheduling and tagging to cleaning and delivery—in a fast operator interface.",
      "Reducing manual bookkeeping friction through clear status transitions and customer lookup.",
    ],
    architectureDecisions: [
      "Designed state-driven order management workflows with clear stage tracking and automated operational cues.",
      "Structured a clean web and dashboard workspace balancing active order queues with customer pickup scheduling.",
    ],
    outcomes: [
      "Deployed interactive product prototype at maakleans.vercel.app illustrating end-to-end operational workflow design.",
    ],
    screenshot: "/images/projects/maakleans.jpg",
    screenshotLabel: "maakleans.vercel.app",
    screenshotAlt:
      "Screenshot of Maakleans dry-cleaning platform prototype at maakleans.vercel.app",
    previewVariant: "maakleans-ops",
    featured: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
