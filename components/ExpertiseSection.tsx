"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, Layers } from "lucide-react";
import { expertiseCategories } from "@/data/expertise";
import { EDITORIAL_EASE } from "@/lib/motion";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";

export function ExpertiseSection() {
  const [activeId, setActiveId] = useState(expertiseCategories[0].id);
  const [viewAll, setViewAll] = useState(false);

  const activeCategory =
    expertiseCategories.find((cat) => cat.id === activeId) ??
    expertiseCategories[0];

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="scroll-mt-24 relative py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="expertise-heading"
          index="03"
          eyebrow="Technical Expertise"
          title="Capabilities mapped across the frontend lifecycle."
          description="Organised by architectural responsibility—from component primitives and state synchronization to testing and delivery."
        />

        <RevealAnimation>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Select a domain to inspect stack &amp; engineering focus
            </p>

            <button
              type="button"
              onClick={() => setViewAll((prev) => !prev)}
              aria-pressed={viewAll}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                viewAll
                  ? "border-accent bg-accent text-[#080909] font-medium"
                  : "border-[var(--border-strong)] bg-surface text-foreground hover:border-accent hover:text-accent"
              }`}
            >
              {viewAll ? (
                <Layers className="h-3.5 w-3.5" />
              ) : (
                <LayoutGrid className="h-3.5 w-3.5" />
              )}
              <span>{viewAll ? "Interactive Inspector" : "View Full Matrix"}</span>
            </button>
          </div>

          {viewAll ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {expertiseCategories.map((category) => (
                <div
                  key={category.id}
                  className="flex flex-col justify-between border border-[var(--border-subtle)] bg-surface/50 p-6 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                      <span className="font-mono text-xs text-accent">
                        [{category.index}]
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                        {category.focusLabel}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {category.summary}
                    </p>
                  </div>

                  <ul className="mt-6 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-4">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 font-mono text-xs text-foreground/90"
                      >
                        <span className="h-1 w-1 shrink-0 bg-accent" />
                        <span className="truncate">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left: Domain Selector Rail */}
              <div
                className="lg:col-span-5 space-y-2"
                role="tablist"
                aria-orientation="vertical"
                aria-label="Technical expertise domains"
              >
                {expertiseCategories.map((category, catIdx) => {
                  const isActive = category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      id={`expertise-tab-${category.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`expertise-panel-${category.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveId(category.id)}
                      onKeyDown={(e) => {
                        let nextIdx = -1;
                        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                          nextIdx = (catIdx + 1) % expertiseCategories.length;
                        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                          nextIdx =
                            (catIdx - 1 + expertiseCategories.length) %
                            expertiseCategories.length;
                        } else if (e.key === "Home") {
                          nextIdx = 0;
                        } else if (e.key === "End") {
                          nextIdx = expertiseCategories.length - 1;
                        }
                        if (nextIdx !== -1) {
                          e.preventDefault();
                          const nextCat = expertiseCategories[nextIdx];
                          setActiveId(nextCat.id);
                          document
                            .getElementById(`expertise-tab-${nextCat.id}`)
                            ?.focus();
                        }
                      }}
                      className={`group relative w-full border text-left p-5 transition-colors ${
                        isActive
                          ? "border-[var(--border-accent)] bg-surface-elevated"
                          : "border-[var(--border-subtle)] bg-surface/35 hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="expertise-active-bar"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 32,
                          }}
                          className="absolute inset-y-0 left-0 w-[3px] bg-accent"
                        />
                      ) : null}

                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`font-mono text-xs ${
                              isActive ? "text-accent" : "text-subtle"
                            }`}
                          >
                            {category.index}
                          </span>
                          <span className="font-display text-lg sm:text-xl font-bold text-foreground">
                            {category.title}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                          {category.skills.length} items
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Architectural Detail Canvas */}
              <div
                id={`expertise-panel-${activeCategory.id}`}
                role="tabpanel"
                aria-labelledby={`expertise-tab-${activeCategory.id}`}
                tabIndex={0}
                className="lg:col-span-7 border border-[var(--border-subtle)] bg-surface/60 p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                    className="space-y-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                          Domain {activeCategory.index} — {activeCategory.focusLabel}
                        </span>
                        <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                          {activeCategory.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-base sm:text-lg leading-relaxed text-muted max-w-2xl">
                      {activeCategory.summary}
                    </p>

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle mb-4">
                        Core Technologies &amp; Practices
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeCategory.skills.map((skill, idx) => (
                          <div
                            key={skill}
                            className="flex items-center justify-between border border-[var(--border-subtle)] bg-[#0C0E0D] px-4 py-3.5 transition-colors hover:border-[var(--border-accent)]"
                          >
                            <span className="text-sm font-medium text-foreground">
                              {skill}
                            </span>
                            <span className="font-mono text-[10px] text-accent">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}
        </RevealAnimation>
      </div>
    </section>
  );
}
