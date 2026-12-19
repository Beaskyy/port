import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ProjectNotFound() {
  return (
    <>
      <Navbar defaultActive="work" />
      <main
        id="main-content"
        className="flex min-h-[calc(100svh-80px)] items-center pt-28 pb-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="border-t border-b border-[var(--border-subtle)] py-14 sm:py-20">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              [404 // Case Study]
            </span>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Case study not found.
            </h1>
            <p className="mt-4 max-w-xl text-base text-muted">
              Select one of the documented projects below or return to the
              Selected Work section.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="border border-[var(--border-subtle)] bg-surface/50 p-4 transition-colors hover:border-[var(--border-accent)]"
                >
                  <span className="font-mono text-[10px] text-accent">
                    [{project.index}]
                  </span>
                  <p className="mt-1 font-display text-lg font-bold text-foreground">
                    {project.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {project.category}
                  </p>
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/#work"
                className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#080909] transition-colors hover:bg-[#d7ff6e]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Selected Work</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
