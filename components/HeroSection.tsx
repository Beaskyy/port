"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDownRight, ArrowUpRight, Layers, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { EDITORIAL_EASE } from "@/lib/motion";
import { MagneticButton } from "@/components/MagneticButton";
import { TextMaskReveal } from "@/components/RevealAnimation";

const SYSTEM_PILLARS = [
  {
    code: "SYS—01",
    title: "Multi-App Consolidation",
    detail: "17 dashboards unified into 4 repositories",
    href: "/work/odel-superspace",
  },
  {
    code: "PERF—02",
    title: "App Router & SSR / ISR",
    detail: "~40% page-load performance gain",
    href: "/work/send24",
  },
  {
    code: "A11Y—03",
    title: "Design Systems & Access",
    detail: "Composable primitives built to scale",
    href: "/work/deaf-access-foundation",
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const gridShiftX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const gridShiftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-labelledby="hero-heading"
      className="scroll-mt-24 relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14"
    >
      {/* Subtle interactive architectural grid background */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { x: gridShiftX, y: gridShiftY }
        }
        className="pointer-events-none absolute -inset-8 bg-architectural-grid opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grain-overlay"
      />
      {/* Directional vignette to anchor focus on typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(200,255,61,0.06),transparent_55%),linear-gradient(to_bottom,rgba(8,9,9,0.1)_0%,rgba(8,9,9,0.65)_75%,#080909_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-10 lg:gap-14">
        {/* Top Metadata Strip */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4"
        >
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 bg-accent" />
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-muted">
              {profile.hero.eyebrow}
            </p>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {profile.location}
            </span>
            <span className="hidden sm:inline-flex items-center gap-2 text-foreground">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {profile.availability.status}
            </span>
          </div>
        </motion.div>

        {/* Main Asymmetric Editorial Composition (CTAs precede System Lens on mobile) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-8 lg:gap-y-12 my-auto">
          <div className="order-1 lg:col-span-8 xl:col-span-9">
            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.45rem,7.2vw,6.4rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-foreground"
            >
              <TextMaskReveal immediate delay={0.05}>
                <span className="block">Engineering digital</span>
              </TextMaskReveal>
              <TextMaskReveal immediate delay={0.14}>
                <span className="block">experiences that make</span>
              </TextMaskReveal>
              <TextMaskReveal immediate delay={0.23}>
                <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-accent italic font-bold pr-1">
                    {profile.hero.headlineEmphasis}
                  </span>
                  <span>{profile.hero.headlineEnd}</span>
                </span>
              </TextMaskReveal>
            </h1>
          </div>

          {/* Interactive System Architecture Panel */}
          <motion.aside
            aria-label="Engineering architecture highlights"
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EDITORIAL_EASE }}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformPerspective: 900,
                  }
            }
            className="order-3 lg:order-2 lg:col-span-4 xl:col-span-3 border border-[var(--border-subtle)] bg-[#0E100F]/90 backdrop-blur-sm p-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 mb-4">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                <Layers className="h-3.5 w-3.5" />
                System Lens
              </span>
              <span className="font-mono text-[10px] text-subtle">
                01—03
              </span>
            </div>

            <div className="space-y-3">
              {SYSTEM_PILLARS.map((pillar) => (
                <Link
                  key={pillar.code}
                  href={pillar.href}
                  data-cursor="INSPECT"
                  className="group block border border-[var(--border-subtle)] bg-surface/60 p-3 transition-colors hover:border-[var(--border-accent)] hover:bg-surface-elevated"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-accent">
                      {pillar.code}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{pillar.detail}</p>
                </Link>
              ))}
            </div>
          </motion.aside>

          {/* Supporting Copy, CTAs & Scroll Cue */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: EDITORIAL_EASE }}
            className="order-2 lg:order-3 lg:col-span-12 grid grid-cols-1 gap-7 border-t border-[var(--border-subtle)] pt-6 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-7"
          >
            <div className="lg:col-span-5">
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-muted">
                {profile.hero.supportingCopy}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <a
                  href="#work"
                  data-cursor="EXPLORE"
                  className="group inline-flex items-center gap-2.5 bg-accent px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#080909] transition-colors hover:bg-[#d7ff6e]"
                >
                  <span>Explore my work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.18}>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 border border-[var(--border-strong)] bg-surface/60 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Let&apos;s talk</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticButton>
            </div>

            <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle lg:hidden">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>{profile.experienceYears}</span>
              </div>

              <a
                href="#work"
                aria-label="Scroll to selected work"
                className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
              >
                <span>Scroll</span>
                <span className="relative h-8 w-px overflow-hidden bg-[var(--border-strong)]">
                  <motion.span
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: ["-100%", "100%"] }
                    }
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-x-0 top-0 h-1/2 bg-accent"
                  />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
