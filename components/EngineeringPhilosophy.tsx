"use client";

import { philosophyItems } from "@/data/philosophy";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";

export function EngineeringPhilosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="scroll-mt-24 relative py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="philosophy-heading"
          index="05"
          eyebrow="Engineering Philosophy"
          title="Principles that guide every architecture & interface decision."
        />

        <div className="border-t border-[var(--border-subtle)]">
          {philosophyItems.map((item, idx) => (
            <RevealAnimation key={item.number} delay={idx * 0.05}>
              <div className="group grid grid-cols-1 gap-4 border-b border-[var(--border-subtle)] py-7 sm:py-9 lg:grid-cols-12 lg:items-baseline lg:gap-8 transition-colors hover:bg-surface/30 px-2 sm:px-4">
                <div className="lg:col-span-2 flex items-center gap-3">
                  <span className="font-mono text-sm sm:text-base font-medium text-muted transition-colors group-hover:text-accent">
                    {item.number}
                  </span>
                  <span className="h-px w-8 bg-[var(--border-subtle)] transition-all duration-300 group-hover:w-12 group-hover:bg-accent" />
                </div>

                <div className="lg:col-span-6">
                  <h3 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold leading-snug tracking-[-0.02em] text-foreground transition-transform duration-300 group-hover:translate-x-1">
                    {item.statement}
                  </h3>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-sm leading-relaxed text-muted">
                    {item.annotation}
                  </p>
                </div>
              </div>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
