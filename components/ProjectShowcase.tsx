"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Maximize2 } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectPreview } from "@/components/ProjectPreview";
import { ProjectDetails } from "@/components/ProjectDetails";

export function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const [odel, send24, deafAccess, venspace, maakleans] = projects;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-24 relative py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="work-heading"
          index="01"
          eyebrow="Selected Work"
          title="Systems shipped, consolidated, and engineered to last."
          description="Production enterprise platforms, performance-critical Next.js apps, accessible web experiences, and operational SaaS concepts."
        />

        <div className="space-y-16 md:space-y-24 lg:space-y-28">
          {/* 01 — ODEL / Superspace: Asymmetric Flagship Feature */}
          {odel ? (
            <RevealAnimation>
              <article className="group grid grid-cols-1 gap-8 border-b border-[var(--border-subtle)] pb-14 lg:grid-cols-12 lg:gap-10 lg:pb-20">
                <div
                  className="lg:col-span-7"
                  data-cursor="ARCHITECT"
                >
                  <ProjectPreview project={odel} priority />
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-accent">
                        {odel.index}
                      </span>
                      <span className="border border-[var(--border-accent)] bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        {odel.kind}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {odel.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                      {odel.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-muted">
                      {odel.shortDescription}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-5">
                      {odel.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-foreground/90"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5">
                    <div className="flex flex-wrap gap-1.5">
                      {odel.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--border-subtle)] bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={`/work/${odel.slug}`}
                        data-cursor="CASE STUDY"
                        className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#080909] transition-colors hover:bg-accent"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      {odel.liveUrl ? (
                        <a
                          href={odel.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-[var(--border-accent)] bg-accent/10 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent transition-colors hover:bg-accent hover:text-[#080909]"
                        >
                          <span>ODEL</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                      {odel.secondaryUrl ? (
                        <a
                          href={odel.secondaryUrl.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
                        >
                          <span>Superspace</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(odel)}
                        className="inline-flex items-center gap-2 border border-[var(--border-subtle)] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Inspect</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </RevealAnimation>
          ) : null}

          {/* 02 — Send24: Reversed Split Composition */}
          {send24 ? (
            <RevealAnimation>
              <article className="group grid grid-cols-1 gap-8 border-b border-[var(--border-subtle)] pb-14 lg:grid-cols-12 lg:gap-10 lg:pb-20">
                <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-accent">
                        {send24.index}
                      </span>
                      <span className="border border-[var(--border-accent)] bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        {send24.kind}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {send24.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                      {send24.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-muted">
                      {send24.shortDescription}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-5">
                      {send24.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-foreground/90"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5">
                    <div className="flex flex-wrap gap-1.5">
                      {send24.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--border-subtle)] bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={`/work/${send24.slug}`}
                        data-cursor="CASE STUDY"
                        className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#080909] transition-colors hover:bg-accent"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      {send24.liveUrl ? (
                        <a
                          href={send24.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-[var(--border-accent)] bg-accent/10 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent transition-colors hover:bg-accent hover:text-[#080909]"
                        >
                          <span>Visit Live</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(send24)}
                        className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Quick Inspect</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div
                  className="lg:col-span-7 order-1 lg:order-2"
                  data-cursor="METRICS"
                >
                  <ProjectPreview project={send24} />
                </div>
              </article>
            </RevealAnimation>
          ) : null}

          {/* 03 — Deaf Access Foundation: Full-Width Editorial Feature */}
          {deafAccess ? (
            <RevealAnimation>
              <article className="group border-b border-[var(--border-subtle)] pb-14 lg:pb-20">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end mb-8">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-accent">
                        {deafAccess.index}
                      </span>
                      <span className="border border-[var(--border-accent)] bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        {deafAccess.kind}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {deafAccess.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                      {deafAccess.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                      {deafAccess.shortDescription}
                    </p>
                  </div>

                  <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                    {deafAccess.liveUrl ? (
                      <a
                        href={deafAccess.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-accent bg-accent/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent transition-colors hover:bg-accent hover:text-[#080909]"
                      >
                        <span>Visit Live Platform</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                    <Link
                      href={`/work/${deafAccess.slug}`}
                      className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#080909] transition-colors hover:bg-accent"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <ProjectPreview project={deafAccess} />

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {deafAccess.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-2 text-sm text-muted"
                      >
                        <span className="h-1 w-1 bg-accent" />
                        {item}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(deafAccess)}
                    className="self-start sm:self-auto inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground hover:text-accent"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Quick Inspect</span>
                  </button>
                </div>
              </article>
            </RevealAnimation>
          ) : null}

          {/* 04 & 05 — Staggered Asymmetric Pair: Venspace (Shipped) & Maakleans (Conceptual) */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            {venspace ? (
              <RevealAnimation className="lg:col-span-6">
                <article className="group flex h-full flex-col justify-between border border-[var(--border-subtle)] bg-surface/40 p-5 sm:p-7 transition-colors hover:border-[var(--border-strong)]">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-accent">
                          {venspace.index}
                        </span>
                        <span className="border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground">
                          {venspace.kind}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        {venspace.category}
                      </span>
                    </div>

                    <ProjectPreview project={venspace} />

                    <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                      {venspace.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted">
                      {venspace.shortDescription}
                    </p>

                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-4">
                      {venspace.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-foreground/85"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href={`/work/${venspace.slug}`}
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:text-accent"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      {venspace.liveUrl ? (
                        <a
                          href={venspace.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent hover:underline"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(venspace)}
                      className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>Inspect</span>
                    </button>
                  </div>
                </article>
              </RevealAnimation>
            ) : null}

            {maakleans ? (
              <RevealAnimation delay={0.1} className="lg:col-span-6 lg:mt-14">
                <article className="group flex h-full flex-col justify-between border border-[var(--border-subtle)] bg-surface/40 p-5 sm:p-7 transition-colors hover:border-[var(--border-strong)]">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-accent">
                          {maakleans.index}
                        </span>
                        <span className="border border-dashed border-[var(--border-accent)] bg-accent/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                          {maakleans.kind}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        {maakleans.category}
                      </span>
                    </div>

                    <ProjectPreview project={maakleans} />

                    <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                      {maakleans.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted">
                      {maakleans.shortDescription}
                    </p>

                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-4">
                      {maakleans.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-foreground/85"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href={`/work/${maakleans.slug}`}
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:text-accent"
                      >
                        <span>Product Blueprint</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      {maakleans.liveUrl ? (
                        <a
                          href={maakleans.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent hover:underline"
                        >
                          <span>Prototype</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(maakleans)}
                      className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>Inspect</span>
                    </button>
                  </div>
                </article>
              </RevealAnimation>
            ) : null}
          </div>
        </div>
      </div>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
