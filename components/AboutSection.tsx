import Image from "next/image";
import { GraduationCap, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 relative py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="about-heading"
          index="02"
          eyebrow="About Me"
          title="More than writing code. Building things that matter."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Asymmetric Editorial Portrait Frame */}
          <RevealAnimation className="lg:col-span-5">
            <div className="relative border border-[var(--border-subtle)] bg-surface p-3 sm:p-4">
              {/* Technical registration marks */}
              <div className="flex items-center justify-between pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span>PORTRAIT // 01</span>
                <span className="text-accent">{profile.location}</span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[var(--border-subtle)] bg-[#0C0E0D]">
                {profile.portrait.src ? (
                  <Image
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8 bg-architectural-grid">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                      <span>[PORTRAIT PLACEHOLDER]</span>
                      <span>4:5 FRAME</span>
                    </div>

                    <div className="my-auto flex flex-col items-center text-center">
                      <div className="flex h-24 w-24 items-center justify-center border border-[var(--border-accent)] bg-[#111412]">
                        <span className="font-display text-3xl font-extrabold tracking-tight text-accent">
                          AA
                        </span>
                      </div>
                      <p className="mt-5 font-display text-xl font-bold text-foreground">
                        {profile.name}
                      </p>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                        {profile.title}
                      </p>
                      <p className="mt-4 max-w-[240px] font-mono text-[10px] leading-relaxed text-subtle">
                        Add portrait image in{" "}
                        <code className="text-foreground/80">
                          data/profile.ts
                        </code>{" "}
                        to display photo.
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 font-mono text-[10px] text-muted">
                      <span>EXP: {profile.experienceYears}</span>
                      <span className="text-accent">UI / SYSTEMS</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-muted">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span className="truncate">{profile.location}</span>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span className="truncate">Univ. of Ibadan</span>
                </div>
              </div>
            </div>
          </RevealAnimation>

          {/* Editorial Narrative & Philosophy Statement */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:pt-2">
            <RevealAnimation delay={0.08} className="space-y-6">
              {profile.about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "font-display text-2xl sm:text-3xl font-semibold leading-[1.25] tracking-[-0.02em] text-foreground"
                      : "text-base sm:text-lg leading-relaxed text-muted max-w-2xl"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </RevealAnimation>

            {/* Compact Engineering Philosophy Callout */}
            <RevealAnimation delay={0.14}>
              <blockquote className="border-l-2 border-accent bg-surface/60 px-6 py-6 sm:px-8 sm:py-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  Engineering Perspective
                </p>
                <p className="mt-3 font-display text-xl sm:text-2xl font-semibold leading-snug text-foreground">
                  &ldquo;{profile.about.philosophyStatement}&rdquo;
                </p>
              </blockquote>
            </RevealAnimation>

            {/* Grounding Credentials Grid */}
            <RevealAnimation delay={0.18}>
              <dl className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-7 sm:grid-cols-3">
                <div className="border border-[var(--border-subtle)] bg-surface/35 p-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Experience
                  </dt>
                  <dd className="mt-2 font-display text-xl font-bold text-foreground">
                    {profile.experienceYears}
                  </dd>
                </div>
                <div className="border border-[var(--border-subtle)] bg-surface/35 p-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Education
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-foreground">
                    {profile.education.degree}
                  </dd>
                  <dd className="mt-0.5 text-xs text-muted">
                    {profile.education.institution}
                  </dd>
                </div>
                <div className="border border-[var(--border-subtle)] bg-surface/35 p-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Focus
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-foreground">
                    Architecture &amp; Product UI
                  </dd>
                  <dd className="mt-0.5 text-xs text-muted">
                    Design systems &amp; performance
                  </dd>
                </div>
              </dl>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
}
