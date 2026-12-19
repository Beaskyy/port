import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar defaultActive="home" />
      <main
        id="main-content"
        className="flex min-h-[calc(100svh-80px)] items-center pt-28 pb-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="border-t border-b border-[var(--border-subtle)] py-14 sm:py-20">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-accent">
                [404]
              </span>
              <span className="h-px w-8 bg-[var(--border-strong)]" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Route Not Found
              </span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-foreground">
              This route doesn&apos;t exist{" "}
              <span className="text-accent italic">yet.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-muted">
              The page you requested could not be found. Explore the main
              portfolio or jump directly into the selected engineering case
              studies.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#080909] transition-colors hover:bg-[#d7ff6e]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return Home</span>
              </Link>
              <Link
                href="/#work"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <span>View Selected Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
