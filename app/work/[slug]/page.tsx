import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectPreview } from "@/components/ProjectPreview";
import { RevealAnimation } from "@/components/RevealAnimation";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${project.title} — Case Study`,
      description: project.shortDescription,
      url: `/work/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Case Study`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <>
      <Navbar defaultActive="work" />
      <main id="main-content" className="pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Back Breadcrumb */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Selected Work</span>
            </Link>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent">
                [{project.index}]
              </span>
              <span className="border border-[var(--border-accent)] bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                {project.kind}
              </span>
            </div>
          </div>

          {/* Case Study Header */}
          <header className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {project.category}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-foreground">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg sm:text-xl leading-relaxed text-muted">
                {project.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#080909] transition-colors hover:bg-[#d7ff6e]"
                >
                  <span>
                    {project.screenshotLabel
                      ? `Visit ${project.screenshotLabel}`
                      : "Visit Live Website"}
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : null}
              {project.secondaryUrl ? (
                <a
                  href={project.secondaryUrl.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Visit {project.secondaryUrl.label}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </header>

          {/* Interactive Architectural / Screenshot Preview */}
          <RevealAnimation className="mb-16">
            <ProjectPreview project={project} />
          </RevealAnimation>

          {/* Contribution & Stack Overview */}
          <div className="grid grid-cols-1 gap-10 border-t border-[var(--border-subtle)] pt-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7 space-y-10">
              <section aria-labelledby="contribution-heading">
                <h2
                  id="contribution-heading"
                  className="font-mono text-xs uppercase tracking-[0.18em] text-accent"
                >
                  Role &amp; Contribution
                </h2>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-foreground">
                  {project.contribution}
                </p>
              </section>

              <section aria-labelledby="challenges-heading">
                <h2
                  id="challenges-heading"
                  className="font-mono text-xs uppercase tracking-[0.18em] text-accent"
                >
                  Key Engineering Challenges
                </h2>
                <ul className="mt-4 space-y-3.5">
                  {project.challenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-3 border border-[var(--border-subtle)] bg-surface/50 p-4 text-sm sm:text-base leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="decisions-heading">
                <h2
                  id="decisions-heading"
                  className="font-mono text-xs uppercase tracking-[0.18em] text-accent"
                >
                  Architecture &amp; Decisions
                </h2>
                <ul className="mt-4 space-y-3.5">
                  {project.architectureDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-3 border border-[var(--border-subtle)] bg-[#0C0E0D] p-4 text-sm sm:text-base leading-relaxed text-foreground/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="lg:col-span-5 space-y-8">
              <div className="border border-[var(--border-subtle)] bg-surface/55 p-6 sm:p-7">
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  Key Highlights
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[var(--border-subtle)] bg-surface/55 p-6 sm:p-7">
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  Outcomes &amp; Impact
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[var(--border-subtle)] bg-surface/55 p-6 sm:p-7">
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  Technology Stack
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--border-subtle)] bg-[#0B0D0C] px-3 py-1.5 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* Next Project Navigation */}
          <div className="mt-20 border-t border-[var(--border-subtle)] pt-10">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col gap-4 border border-[var(--border-subtle)] bg-surface/40 p-6 sm:p-8 sm:flex-row sm:items-center sm:justify-between transition-colors hover:border-[var(--border-accent)]"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  Next Case Study [{nextProject.index}]
                </span>
                <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {nextProject.title}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {nextProject.category}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-foreground group-hover:text-accent">
                <span>Explore</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
