"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Download, Menu } from "lucide-react";
import { profile } from "@/data/profile";
import { MobileNavigation, type NavLinkItem } from "@/components/MobileNavigation";

const NAV_LINKS: NavLinkItem[] = [
  { id: "home", label: "Home", href: "/#home", index: "00" },
  { id: "work", label: "Work", href: "/#work", index: "01" },
  { id: "about", label: "About", href: "/#about", index: "02" },
  { id: "experience", label: "Experience", href: "/#experience", index: "03" },
  { id: "contact", label: "Contact", href: "/#contact", index: "04" },
];

interface NavbarProps {
  defaultActive?: string;
}

export function Navbar({ defaultActive = "home" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(defaultActive);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionToNavId: Record<string, string> = {
      home: "home",
      work: "work",
      about: "about",
      expertise: "about",
      experience: "experience",
      philosophy: "experience",
      contact: "contact",
    };

    const elements = Object.keys(sectionToNavId)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const visibleId = visible[0]?.target?.id;
        if (visibleId && sectionToNavId[visibleId]) {
          setActiveSection(sectionToNavId[visibleId]);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[#080909]/85 backdrop-blur-md py-3.5"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Wordmark + Availability */}
          <div className="flex items-center gap-4 xl:gap-6">
            <Link
              href="/#home"
              className="group flex items-center gap-2.5 focus-visible:outline-accent"
            >
              <span className="font-display text-sm sm:text-base font-extrabold tracking-[0.06em] uppercase text-foreground transition-colors group-hover:text-accent">
                {profile.wordmark}
              </span>
            </Link>

            <div
              className="hidden xl:flex items-center gap-2 border border-[var(--border-subtle)] bg-surface/70 px-2.5 py-1"
              title={profile.availability.detail}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-full bg-accent opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Available
              </span>
            </div>
          </div>

          {/* Center: Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center">
            <ul className="flex items-center gap-1 lg:gap-2 border border-[var(--border-subtle)] bg-[#101211]/75 px-2 py-1.5 backdrop-blur-sm">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      onClick={() => setActiveSection(link.id)}
                      className={`relative block px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        isActive
                          ? "text-[#080909]"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 34,
                          }}
                          className="absolute inset-0 bg-accent"
                        />
                      ) : null}
                      <span className="relative z-10">{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: Resume & CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={profile.resume.href}
              download={profile.resume.filename}
              className="hidden sm:inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-[var(--border-strong)] hover:text-foreground"
            >
              <Download className="h-3.5 w-3.5 text-accent" />
              <span>Resume</span>
            </a>

            <Link
              href="/#contact"
              className="hidden sm:inline-flex items-center gap-1.5 bg-foreground px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#080909] transition-colors hover:bg-accent"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-strong)] bg-surface/80 text-foreground transition-colors hover:border-accent hover:text-accent md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
        activeSection={activeSection}
      />
    </>
  );
}
