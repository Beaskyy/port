export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface ProfileConfig {
  name: string;
  wordmark: string;
  title: string;
  experienceYears: string;
  location: string;
  availability: {
    status: string;
    detail: string;
    isAvailable: boolean;
  };
  education: {
    degree: string;
    institution: string;
  };
  /**
   * Replace with your real email address when ready.
   * Keep `isPlaceholder: true` until replaced so the UI indicates it honestly.
   */
  email: {
    address: string;
    isPlaceholder: boolean;
  };
  /**
   * Replace `/resume/Afeez-Akintobi-Resume.pdf` in `public/resume/` with your actual PDF.
   */
  resume: {
    href: string;
    filename: string;
    isPlaceholder: boolean;
  };
  /**
   * Set to a path in `public/images/` (e.g. "/images/afeez-portrait.jpg") to display your real portrait.
   */
  portrait: {
    src: string | null;
    alt: string;
  };
  /**
   * Canonical site URL placeholder for SEO metadata, sitemap, and Open Graph tags.
   */
  siteUrl: string;
  social: {
    github: SocialLink;
    linkedin: SocialLink;
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineEmphasis: string;
    headlineEnd: string;
    supportingCopy: string;
  };
  about: {
    headline: string;
    paragraphs: string[];
    philosophyStatement: string;
  };
  contact: {
    headline: string;
    supportingCopy: string;
  };
}

export const profile: ProfileConfig = {
  name: "Afeez Akintobi",
  wordmark: "AFEEZ AKINTOBI",
  title: "Senior Frontend Engineer",
  experienceYears: "6+ Years",
  location: "Lagos, Nigeria",
  availability: {
    status: "Available for select roles & advisory",
    detail: "Open to Nigerian and international opportunities",
    isAvailable: true,
  },
  education: {
    degree: "B.Sc. Petroleum Engineering",
    institution: "University of Ibadan",
  },
  email: {
    address: "akintobiafeez374@gmail.com",
    isPlaceholder: false,
  },
  resume: {
    href: "/resume/Afeez_Akintobi_Senior_Frontend_Engineer_Resume.pdf",
    filename: "Afeez_Akintobi_Senior_Frontend_Engineer_Resume.pdf",
    isPlaceholder: false,
  },
  portrait: {
    src: "/images/afeez-portrait.jpg",
    alt: "Portrait of Afeez Akintobi, Senior Frontend Engineer",
  },
  siteUrl: "https://afeezakintobi.dev",
  social: {
    github: {
      label: "GitHub",
      href: "https://github.com/Beaskyy",
      handle: "@Beaskyy",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://linkedin.com/in/afeez-akintobi",
      handle: "in/afeez-akintobi",
    },
  },
  hero: {
    eyebrow: "SENIOR FRONTEND ENGINEER · 6+ YEARS EXPERIENCE",
    headlineStart: "Engineering digital experiences that make",
    headlineEmphasis: "complex things",
    headlineEnd: "feel simple.",
    supportingCopy:
      "I'm Afeez, a Senior Frontend Engineer focused on building scalable applications, intuitive interfaces, and high-performance digital products.",
  },
  about: {
    headline: "More than writing code. Building things that matter.",
    paragraphs: [
      "I'm a Senior Frontend Engineer with over six years of experience building modern web applications, scalable interfaces, and digital products.",
      "My work sits at the intersection of engineering, design, and problem-solving. I enjoy transforming complex requirements into intuitive experiences while ensuring the underlying architecture remains maintainable, scalable, and performant.",
      "From building enterprise dashboards to designing reusable component systems and integrating complex APIs, I approach every project with a focus on quality, clarity, and long-term maintainability.",
    ],
    philosophyStatement:
      "Great frontend engineering is not just about what users see. It's about the decisions, systems, and details that make everything work beautifully.",
  },
  contact: {
    headline: "Have something interesting to build?",
    supportingCopy:
      "I'm always interested in meaningful projects, challenging engineering problems, and opportunities to build exceptional digital experiences.",
  },
};
