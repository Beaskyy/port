"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Mail,
  MessageSquarePlus,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { MagneticButton } from "@/components/MagneticButton";
import { RevealAnimation, TextMaskReveal } from "@/components/RevealAnimation";

const INQUIRY_TOPICS = [
  "Senior Frontend Role",
  "Architecture / Advisory",
  "Product Collaboration",
] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [lagosTime, setLagosTime] = useState<string | null>(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [topic, setTopic] = useState<(typeof INQUIRY_TOPICS)[number]>(
    "Senior Frontend Role"
  );
  const [senderName, setSenderName] = useState("");
  const [briefNote, setBriefNote] = useState("");
  const [briefCopied, setBriefCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setLagosTime(`${formatted} WAT`);
      } catch {
        setLagosTime("WAT (UTC+1)");
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const composedMailto = (() => {
    const subject = encodeURIComponent(
      `[${topic}] ${senderName.trim() ? `From ${senderName.trim()}` : "Inquiry for Afeez Akintobi"}`
    );
    const body = encodeURIComponent(
      `Hi Afeez,\n\nTopic: ${topic}\n${senderName.trim() ? `Name: ${senderName.trim()}\n` : ""}\n${briefNote.trim() || "I'd love to discuss an engineering opportunity or project."}\n`
    );
    return `mailto:${profile.email.address}?subject=${subject}&body=${body}`;
  })();

  const handleCopyBrief = async () => {
    const summary = `To: ${profile.email.address}\nTopic: ${topic}${senderName.trim() ? `\nFrom: ${senderName.trim()}` : ""}\n\n${briefNote.trim() || "I'd love to discuss an engineering opportunity or project."}`;
    try {
      await navigator.clipboard.writeText(summary);
      setBriefCopied(true);
      window.setTimeout(() => setBriefCopied(false), 2200);
    } catch {
      setBriefCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 relative overflow-hidden border-t border-[var(--border-subtle)] py-24 sm:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(200,255,61,0.07),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <RevealAnimation className="flex items-center gap-3 mb-6">
              <span className="font-mono text-xs tracking-[0.2em] text-accent">
                [06]
              </span>
              <span className="h-px w-8 bg-[var(--border-strong)]" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Get In Touch
              </span>
            </RevealAnimation>

            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.5rem,6.5vw,5.75rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-foreground"
            >
              <TextMaskReveal>
                <span>Have something</span>
              </TextMaskReveal>
              <TextMaskReveal delay={0.08}>
                <span>
                  interesting to{" "}
                  <span className="text-accent italic">build?</span>
                </span>
              </TextMaskReveal>
            </h2>

            <RevealAnimation delay={0.14}>
              <p className="mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-muted">
                {profile.contact.supportingCopy}
              </p>
            </RevealAnimation>

            <RevealAnimation delay={0.2} className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href={`mailto:${profile.email.address}`}
                  data-cursor="EMAIL"
                  className="inline-flex items-center gap-2.5 bg-accent px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#080909] transition-colors hover:bg-[#d7ff6e]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Let&apos;s talk</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticButton>

              <button
                type="button"
                onClick={() => setBriefOpen((prev) => !prev)}
                aria-expanded={briefOpen}
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-surface px-5 py-4 font-mono text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                {briefOpen ? (
                  <X className="h-4 w-4 text-accent" />
                ) : (
                  <MessageSquarePlus className="h-4 w-4 text-accent" />
                )}
                <span>{briefOpen ? "Close Composer" : "Compose Brief"}</span>
              </button>

              <MagneticButton strength={0.16}>
                <a
                  href={profile.resume.href}
                  download={profile.resume.filename}
                  className="inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-surface/60 px-5 py-4 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:border-[var(--border-strong)] hover:text-foreground"
                >
                  <Download className="h-4 w-4 text-accent" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>
            </RevealAnimation>

            {/* Optional Brief Composer */}
            {briefOpen ? (
              <div className="mt-8 border border-[var(--border-accent)] bg-surface/85 p-6 space-y-5 max-w-2xl">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    Quick Project / Role Brief
                  </span>
                  <span className="font-mono text-[10px] text-muted">
                    Opens mail client or copies brief
                  </span>
                </div>

                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                    Focus
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TOPICS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`px-3 py-1.5 font-mono text-[11px] transition-colors ${
                          topic === item
                            ? "bg-accent text-[#080909] font-medium"
                            : "border border-[var(--border-subtle)] bg-[#0B0D0C] text-muted hover:text-foreground"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-1.5"
                    >
                      Your Name / Team
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Sarah · Engineering Lead"
                      className="w-full border border-[var(--border-subtle)] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-message"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-1.5"
                    >
                      Context
                    </label>
                    <textarea
                      id="brief-message"
                      rows={3}
                      value={briefNote}
                      onChange={(e) => setBriefNote(e.target.value)}
                      placeholder="Share a quick note on the role, product, or architecture challenge..."
                      className="w-full border border-[var(--border-subtle)] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={composedMailto}
                    className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#080909] transition-colors hover:bg-[#d7ff6e]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open in Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    {briefCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent" />
                        <span className="text-accent">Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {/* Contact Channels Card */}
          <RevealAnimation delay={0.16} className="lg:col-span-4">
            <div className="border border-[var(--border-subtle)] bg-surface/75 p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Direct Channels
                </span>
                <div className="flex items-center gap-3 font-mono text-[10px] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {profile.location}
                  </span>
                  {lagosTime ? (
                    <span className="inline-flex items-center gap-1 text-foreground">
                      <Clock className="h-3 w-3 text-accent" />
                      {lagosTime}
                    </span>
                  ) : null}
                </div>
              </div>

              {/* Email row with transparent placeholder marker */}
              <div className="border border-[var(--border-subtle)] bg-[#0B0D0C] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Email
                  </span>
                  {profile.email.isPlaceholder ? (
                    <span className="border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-subtle">
                      Placeholder
                    </span>
                  ) : null}
                </div>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email.address}`}
                    className="font-mono text-xs sm:text-sm text-foreground hover:text-accent truncate"
                  >
                    {profile.email.address}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="shrink-0 inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-accent" />
                        <span className="text-accent">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profile.social.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-[var(--border-subtle)] bg-[#0B0D0C] p-4 transition-colors hover:border-accent"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      LinkedIn
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <span className="mt-3 font-mono text-xs text-foreground truncate">
                    {profile.social.linkedin.handle}
                  </span>
                </a>

                <a
                  href={profile.social.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-[var(--border-subtle)] bg-[#0B0D0C] p-4 transition-colors hover:border-accent"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      GitHub
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <span className="mt-3 font-mono text-xs text-foreground truncate">
                    {profile.social.github.handle}
                  </span>
                </a>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
}
