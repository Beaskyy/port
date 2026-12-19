"use client";

import { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useDialogFocus } from "@/lib/useDialogFocus";
import { ProjectPreview } from "@/components/ProjectPreview";

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const drawerRef = useRef<HTMLDivElement>(null);

  useDialogFocus({
    isOpen: Boolean(project),
    containerRef: drawerRef,
    onClose,
  });

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[95] flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            ref={drawerRef}
            tabIndex={-1}
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-[var(--border-subtle)] bg-[#0B0D0C] p-6 sm:p-8 lg:p-10 focus:outline-none"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-accent">
                    [{project.index}]
                  </span>
                  <span className="border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {project.kind}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border-strong)] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-8">
              <ProjectPreview project={project} />

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Overview &amp; Contribution
                </h4>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-foreground">
                  {project.shortDescription}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.contribution}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-[var(--border-subtle)] pt-6">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Engineering Challenges
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.challenges.map((challenge) => (
                      <li
                        key={challenge}
                        className="flex gap-2.5 text-xs sm:text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Outcomes &amp; Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex gap-2.5 text-xs sm:text-sm leading-relaxed text-foreground"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--border-subtle)] bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer CTAs */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
                <Link
                  href={`/work/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#080909] transition-colors hover:bg-[#d7ff6e]"
                >
                  <span>Full Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>
                      {project.screenshotLabel
                        ? `Visit ${project.screenshotLabel}`
                        : "Visit Live Site"}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}

                {project.secondaryUrl ? (
                  <a
                    href={project.secondaryUrl.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--border-subtle)] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Visit {project.secondaryUrl.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
