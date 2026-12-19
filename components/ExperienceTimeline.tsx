"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { experiences } from "@/data/experience";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";

export function ExperienceTimeline() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 relative py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="experience-heading"
          index="04"
          eyebrow="Experience"
          title="Career trajectory across product & enterprise teams."
          description="Over six years focused on shipping production frontend systems, shared architectures, and reliable interfaces."
        />

        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] sm:left-[11px] w-px bg-[var(--border-subtle)]"
          />
          {/* Scroll-linked acid-lime line */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? undefined
                : { scaleY: lineScaleY, transformOrigin: "top" }
            }
            className="absolute top-2 bottom-2 left-[7px] sm:left-[11px] w-px bg-accent"
          />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <RevealAnimation key={exp.id} delay={idx * 0.08}>
                <article className="relative border border-[var(--border-subtle)] bg-surface/45 p-6 sm:p-8 lg:p-10 transition-colors hover:border-[var(--border-strong)]">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[23px] sm:-left-[35px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                      exp.isCurrent
                        ? "border-accent bg-[#080909]"
                        : "border-[var(--border-strong)] bg-[#080909]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        exp.isCurrent ? "bg-accent" : "bg-muted"
                      }`}
                    />
                  </span>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                          {exp.period}
                        </span>
                        {exp.isCurrent ? (
                          <span className="border border-[var(--border-accent)] bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                            Current
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                        {exp.company}
                      </h3>
                      <p className="mt-1.5 text-base font-medium text-muted">
                        {exp.role}
                      </p>
                      {exp.summary ? (
                        <p className="mt-4 text-sm leading-relaxed text-muted">
                          {exp.summary}
                        </p>
                      ) : null}
                    </div>

                    <div className="lg:col-span-7 border-t border-[var(--border-subtle)] pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle mb-4">
                        Core Focus
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {exp.focus.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 border border-[var(--border-subtle)] bg-[#0C0E0D] px-3.5 py-3 text-sm text-foreground/90"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
