import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[#070808] py-8 sm:py-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="font-display text-sm font-bold tracking-[0.06em] uppercase text-foreground">
            {profile.wordmark}
          </span>
          <span className="font-mono text-xs text-muted">
            &copy; 2026 {profile.name}. All rights reserved.
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <Link href="/#work" className="hover:text-foreground">
              Work
            </Link>
            <Link href="/#about" className="hover:text-foreground">
              About
            </Link>
            <Link href="/#experience" className="hover:text-foreground">
              Experience
            </Link>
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
          </nav>

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
