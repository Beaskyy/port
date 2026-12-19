import { RevealAnimation } from "@/components/RevealAnimation";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <div className="border-t border-[var(--border-subtle)] pt-8 pb-10 md:pt-10 md:pb-14">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <RevealAnimation className="lg:col-span-3 flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.2em] text-accent">
            [{index}]
          </span>
          <span className="h-px w-6 bg-[var(--border-strong)]" />
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            {eyebrow}
          </span>
        </RevealAnimation>

        <RevealAnimation delay={0.08} className="lg:col-span-6">
          <h2
            id={id}
            className="font-display text-[clamp(2rem,4.4vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-foreground"
          >
            {title}
          </h2>
        </RevealAnimation>

        {description ? (
          <RevealAnimation delay={0.14} className="lg:col-span-3">
            <p className="text-sm leading-relaxed text-muted">{description}</p>
          </RevealAnimation>
        ) : null}
      </div>
    </div>
  );
}
