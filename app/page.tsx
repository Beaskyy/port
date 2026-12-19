import { profile } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { EngineeringPhilosophy } from "@/components/EngineeringPhilosophy";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: profile.siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.education.institution,
  },
  sameAs: [profile.social.github.href, profile.social.linkedin.href],
  knowsAbout: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Frontend Architecture",
    "Design Systems",
    "Web Performance",
    "Web Accessibility",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personStructuredData),
        }}
      />
      <Navbar defaultActive="home" />
      <main id="main-content" className="relative">
        <HeroSection />
        <ProjectShowcase />
        <AboutSection />
        <ExpertiseSection />
        <ExperienceTimeline />
        <EngineeringPhilosophy />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
