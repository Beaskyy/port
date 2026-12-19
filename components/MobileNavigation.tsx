"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Download, X } from "lucide-react";
import { profile } from "@/data/profile";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useDialogFocus } from "@/lib/useDialogFocus";

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  index: string;
}

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLinkItem[];
  activeSection: string;
}

export function MobileNavigation({
  isOpen,
  onClose,
  links,
  activeSection,
}: MobileNavigationProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useDialogFocus({
    isOpen,
    containerRef: dialogRef,
    onClose,
  });

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#080909]/98 backdrop-blur-xl px-6 py-6 md:hidden"
        >
          {/* Top row */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse motion-reduce:animate-none" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {profile.availability.status}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-[var(--border-strong)] text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main links */}
          <nav aria-label="Mobile primary links" className="my-auto py-8">
            <ul className="space-y-4">
              {links.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{
                      delay: 0.05 + idx * 0.04,
                      duration: 0.4,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-3 transition-colors"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-accent">
                          {item.index}
                        </span>
                        <span
                          className={`font-display text-3xl font-bold tracking-tight transition-colors ${
                            isActive
                              ? "text-accent"
                              : "text-foreground group-hover:text-accent"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* Footer actions */}
          <div className="space-y-4 border-t border-[var(--border-subtle)] pt-5">
            <div className="grid grid-cols-2 gap-3">
              <a
                href={profile.resume.href}
                download={profile.resume.filename}
                onClick={onClose}
                className="flex items-center justify-center gap-2 border border-[var(--border-strong)] px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
              <a
                href="#contact"
                onClick={onClose}
                className="flex items-center justify-center gap-2 bg-accent px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#080909]"
              >
                Let&apos;s talk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] text-muted">
              <span>{profile.location}</span>
              <div className="flex items-center gap-4">
                <a
                  href={profile.social.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  GitHub
                </a>
                <a
                  href={profile.social.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
