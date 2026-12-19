"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  GitBranch,
  Globe,
  Layers,
  Monitor,
  Smartphone,
  Zap,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectPreviewProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectPreview({
  project,
  className = "",
  priority = false,
}: ProjectPreviewProps & { priority?: boolean }) {
  const hasScreenshot = Boolean(project.screenshot);
  const [view, setView] = useState<"primary" | "secondary" | "architecture">(
    hasScreenshot ? "primary" : "architecture"
  );

  const activeUrl =
    view === "secondary" && project.secondaryScreenshot?.url
      ? project.secondaryScreenshot.url
      : project.liveUrl;

  const cleanDomain = (url?: string) =>
    url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : null;

  return (
    <div
      className={`relative overflow-hidden border border-[var(--border-subtle)] bg-[#0B0D0C] transition-colors duration-300 group-hover:border-[var(--border-strong)] ${className}`}
    >
      {/* Mock Browser / System Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[#101211] px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-accent/70" />
          </div>
          <span className="ml-1.5 font-mono text-[10px] tracking-[0.12em] text-muted truncate">
            {view === "architecture"
              ? `${project.slug}.architecture`
              : cleanDomain(activeUrl) ?? `${project.slug}.app`}
          </span>
        </div>

        {hasScreenshot ? (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setView("primary")}
              className={`px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                view === "primary"
                  ? "bg-accent text-[#080909] font-medium"
                  : "border border-[var(--border-subtle)] text-muted hover:text-foreground"
              }`}
            >
              {project.screenshotLabel ?? "Live UI"}
            </button>
            {project.secondaryScreenshot ? (
              <button
                type="button"
                onClick={() => setView("secondary")}
                className={`px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                  view === "secondary"
                    ? "bg-accent text-[#080909] font-medium"
                    : "border border-[var(--border-subtle)] text-muted hover:text-foreground"
                }`}
              >
                {project.secondaryScreenshot.label}
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setView("architecture")}
              className={`px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                view === "architecture"
                  ? "bg-accent text-[#080909] font-medium"
                  : "border border-[var(--border-subtle)] text-muted hover:text-foreground"
              }`}
            >
              Architecture
            </button>
          </div>
        ) : (
          <span className="shrink-0 border border-[var(--border-subtle)] bg-black/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
            {project.kind === "Conceptual Product"
              ? "Concept UI"
              : "System Preview"}
          </span>
        )}
      </div>

      {/* Screenshot or Architecture View */}
      {hasScreenshot && view !== "architecture" ? (
        <div className="relative aspect-[16/8.8] w-full overflow-hidden bg-[#0D100F]">
          <Image
            src={
              view === "secondary" && project.secondaryScreenshot
                ? project.secondaryScreenshot.src
                : (project.screenshot as string)
            }
            alt={
              view === "secondary" && project.secondaryScreenshot
                ? project.secondaryScreenshot.alt
                : project.screenshotAlt
            }
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-bottom transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div className="p-4 sm:p-6">
          {project.previewVariant === "odel-architecture" ? (
            <OdelPreview />
          ) : null}
          {project.previewVariant === "send24-logistics" ? (
            <Send24Preview />
          ) : null}
          {project.previewVariant === "deaf-access" ? (
            <DeafAccessPreview />
          ) : null}
          {project.previewVariant === "venspace-ui" ? (
            <VenspacePreview />
          ) : null}
          {project.previewVariant === "maakleans-ops" ? (
            <MaakleansPreview />
          ) : null}
        </div>
      )}
    </div>
  );
}

function OdelPreview() {
  const odelTabs = [
    { id: "consolidation", label: "Repos" },
    { id: "roles", label: "Roles" },
    { id: "tokens", label: "Design System" },
  ] as const;

  const [tab, setTab] = useState<(typeof odelTabs)[number]["id"]>(
    "consolidation"
  );

  const repos = [
    { name: "repo-core-admin", modules: "5 legacy apps", role: "System Ops" },
    { name: "repo-learner-suite", modules: "4 legacy apps", role: "Student" },
    { name: "repo-educator-hub", modules: "4 legacy apps", role: "Instructor" },
    { name: "repo-insights-grid", modules: "4 legacy apps", role: "Leadership" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <GitBranch className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
            17 Dashboards → 4 Repositories
          </span>
        </div>

        <div className="flex items-center gap-1" role="tablist" aria-label="ODEL architecture views">
          {odelTabs.map((item, idx) => {
            const isSelected = tab === item.id;
            return (
              <button
                key={item.id}
                id={`odel-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`odel-panel-${item.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setTab(item.id)}
                onKeyDown={(e) => {
                  let nextIdx = -1;
                  if (e.key === "ArrowRight") {
                    nextIdx = (idx + 1) % odelTabs.length;
                  } else if (e.key === "ArrowLeft") {
                    nextIdx = (idx - 1 + odelTabs.length) % odelTabs.length;
                  }
                  if (nextIdx !== -1) {
                    e.preventDefault();
                    const next = odelTabs[nextIdx];
                    setTab(next.id);
                    document.getElementById(`odel-tab-${next.id}`)?.focus();
                  }
                }}
                className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  isSelected
                    ? "bg-accent text-[#080909] font-medium"
                    : "border border-[var(--border-subtle)] text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`odel-panel-${tab}`}
        role="tabpanel"
        aria-labelledby={`odel-tab-${tab}`}
        tabIndex={0}
      >
        {tab === "consolidation" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {repos.map((repo, idx) => (
              <div
                key={repo.name}
                className="border border-[var(--border-subtle)] bg-[#121513] p-3.5 transition-colors hover:border-[var(--border-accent)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-accent">
                    REPO 0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] text-subtle">
                    {repo.modules}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-foreground">
                  {repo.name}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2">
                  <span className="text-[11px] text-muted">
                    Role: {repo.role}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {tab === "roles" ? (
          <div className="grid grid-cols-3 gap-2.5">
            {["Admin Portal", "Instructor View", "Student Workspace"].map(
              (surface, i) => (
                <div
                  key={surface}
                  className="border border-[var(--border-subtle)] bg-[#121513] p-3"
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                    RBAC—0{i + 1}
                  </span>
                  <p className="mt-1.5 text-xs font-medium text-foreground">
                    {surface}
                  </p>
                  <div className="mt-3 space-y-1.5">
                    <div className="h-1.5 w-full bg-white/10" />
                    <div className="h-1.5 w-3/4 bg-white/10" />
                    <div className="h-1.5 w-1/2 bg-accent/40" />
                  </div>
                </div>
              )
            )}
          </div>
        ) : null}

        {tab === "tokens" ? (
          <div className="border border-[var(--border-subtle)] bg-[#121513] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-foreground">
                @odel/ui-primitives
              </span>
              <span className="font-mono text-[10px] text-accent">
                Shared Across 4 Repos
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {["DataGrid", "RoleShell", "FormKit", "FilterBar"].map((comp) => (
                <div
                  key={comp}
                  className="border border-[var(--border-subtle)] bg-[#0A0C0B] px-2.5 py-2 font-mono text-[10px] text-muted"
                >
                  &lt;{comp} /&gt;
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 font-mono text-[10px] text-muted">
        <span>Shared Design System · Role-Based Architecture</span>
        <span className="text-accent">Enterprise EdTech Ecosystem</span>
      </div>
    </div>
  );
}

function Send24Preview() {
  const [routeMode, setRouteMode] = useState<"SSR" | "ISR">("SSR");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <Zap className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
            Next.js App Router Pipeline
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {(["SSR", "ISR"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setRouteMode(mode)}
              className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                routeMode === mode
                  ? "bg-accent text-[#080909] font-medium"
                  : "border border-[var(--border-subtle)] text-muted hover:text-foreground"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Rendering Flow + Verified Metric */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-7 border border-[var(--border-subtle)] bg-[#121513] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono text-[10px] text-subtle">
            <span>STRATEGY: {routeMode === "SSR" ? "Server-Side Render" : "Incremental Static Regen"}</span>
            <span className="text-accent">ACTIVE</span>
          </div>
          <div className="space-y-2">
            {[
              { label: "App Router Segment", state: "Optimized Routing" },
              { label: "State Layer", state: "Redux + Context API" },
              { label: "Logistics APIs", state: "Integrated Endpoints" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between border border-[var(--border-subtle)] bg-[#0B0D0C] px-3 py-2"
              >
                <span className="text-xs text-foreground">{row.label}</span>
                <span className="font-mono text-[10px] text-muted">
                  {row.state}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="sm:col-span-5 flex flex-col justify-between border border-[var(--border-accent)] bg-[#141813] p-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
            Measured Outcome
          </span>
          <div className="my-3">
            <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              ~40%
            </p>
            <p className="mt-1 text-xs text-muted">
              Improvement in page-load performance
            </p>
          </div>
          <span className="font-mono text-[10px] text-subtle">
            Routing &amp; SSR/ISR optimisations
          </span>
        </div>
      </div>
    </div>
  );
}

function DeafAccessPreview() {
  const [inspectMode, setInspectMode] = useState<"landmarks" | "focus">(
    "landmarks"
  );

  const landmarkRows = [
    { tag: "<header>", desc: "Clear primary navigation" },
    { tag: "<main>", desc: "Ordered heading hierarchy" },
    { tag: "<section>", desc: "Contrast-verified content" },
    { tag: "<footer>", desc: "Accessible resource links" },
  ];

  const focusRows = [
    { tag: "TAB 01", desc: "Skip-to-content & primary nav" },
    { tag: "TAB 02", desc: "Programme & resource cards" },
    { tag: "TAB 03", desc: "High-visibility focus rings" },
    { tag: "TAB 04", desc: "Footer contact & links" },
  ];

  const activeRows = inspectMode === "landmarks" ? landmarkRows : focusRows;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
      <div className="md:col-span-7 border border-[var(--border-subtle)] bg-[#121513] p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              <Globe className="h-3.5 w-3.5" />
              deafaccessfoundation.com
            </span>
            <span className="font-mono text-[10px] text-subtle">WCAG Focus</span>
          </div>
          <p className="mt-3 font-display text-lg font-bold text-foreground leading-snug">
            Inclusive navigation &amp; high-contrast editorial hierarchy
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Built with semantic HTML landmarks, keyboard-first interactions, and responsive breakpoints tailored for accessibility.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border-subtle)]">
          {["Semantic HTML", "Keyboard Nav", "Responsive UI"].map((tag) => (
            <div
              key={tag}
              className="border border-[var(--border-subtle)] bg-[#0A0C0B] px-2 py-1.5 text-center font-mono text-[10px] text-foreground"
            >
              {tag}
            </div>
          ))}
        </div>
      </div>

      <div className="md:col-span-5 border border-[var(--border-subtle)] bg-[#121513] p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2 pb-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            A11y Inspector
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setInspectMode("landmarks")}
              className={`px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                inspectMode === "landmarks"
                  ? "bg-accent text-[#080909] font-medium"
                  : "border border-[var(--border-subtle)] text-muted hover:text-foreground"
              }`}
            >
              Landmarks
            </button>
            <button
              type="button"
              onClick={() => setInspectMode("focus")}
              className={`px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                inspectMode === "focus"
                  ? "bg-accent text-[#080909] font-medium"
                  : "border border-[var(--border-subtle)] text-muted hover:text-foreground"
              }`}
            >
              Focus Order
            </button>
          </div>
        </div>
        {activeRows.map((item) => (
          <div
            key={item.tag}
            className={`flex items-center justify-between border px-3 py-1.5 transition-colors ${
              inspectMode === "focus"
                ? "border-[var(--border-accent)] bg-[#0A0C0B]"
                : "border-[var(--border-subtle)] bg-[#0A0C0B]"
            }`}
          >
            <code className="font-mono text-[11px] text-accent">{item.tag}</code>
            <span className="text-[11px] text-muted">{item.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VenspacePreview() {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <div className="flex items-center gap-2">
          <Layers className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground">
            Component &amp; API Architecture
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setViewport("desktop")}
            aria-label="Preview desktop layout"
            className={`p-1.5 border transition-colors ${
              viewport === "desktop"
                ? "border-accent bg-accent text-[#080909]"
                : "border-[var(--border-subtle)] text-muted hover:text-foreground"
            }`}
          >
            <Monitor className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => setViewport("mobile")}
            aria-label="Preview mobile layout"
            className={`p-1.5 border transition-colors ${
              viewport === "mobile"
                ? "border-accent bg-accent text-[#080909]"
                : "border-[var(--border-subtle)] text-muted hover:text-foreground"
            }`}
          >
            <Smartphone className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div
        className={`mx-auto border border-[var(--border-subtle)] bg-[#121513] p-3.5 transition-all duration-300 ${
          viewport === "mobile" ? "max-w-[230px]" : "w-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2 mb-3">
          <span className="h-2 w-14 bg-white/20" />
          <span className="h-2 w-8 bg-accent/70" />
        </div>
        <div
          className={`grid gap-2.5 ${
            viewport === "mobile" ? "grid-cols-1" : "grid-cols-3"
          }`}
        >
          {["UI Module", "API Sync", "Responsive Grid"].map((block) => (
            <div
              key={block}
              className="border border-[var(--border-subtle)] bg-[#0A0C0B] p-2.5"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
                {block}
              </span>
              <div className="mt-2 h-1.5 w-4/5 bg-white/15" />
              <div className="mt-1 h-1.5 w-1/2 bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MaakleansPreview() {
  const stages = ["Intake", "Cleaning", "Quality Check", "Ready"] as const;
  const [activeStage, setActiveStage] = useState<(typeof stages)[number]>("Intake");

  const stageInfo: Record<(typeof stages)[number], { detail: string; action: string }> = {
    Intake: {
      detail: "Garment tagging, customer profile lookup & order creation",
      action: "Assign tag & cycle",
    },
    Cleaning: {
      detail: "Batch processing status & garment-care workflow tracking",
      action: "Move to inspection",
    },
    "Quality Check": {
      detail: "Item verification against original order manifest",
      action: "Approve for dispatch",
    },
    Ready: {
      detail: "Customer notification & pickup/delivery handoff",
      action: "Complete order",
    },
  };

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
          Operations Workflow Prototype
        </span>
        <span className="font-mono text-[10px] text-subtle">
          Click stage to inspect
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {stages.map((stage, idx) => {
          const isActive = activeStage === stage;
          return (
            <button
              key={stage}
              type="button"
              onClick={() => setActiveStage(stage)}
              className={`border px-2.5 py-2 text-left transition-colors ${
                isActive
                  ? "border-accent bg-accent/15 text-foreground"
                  : "border-[var(--border-subtle)] bg-[#121513] text-muted hover:text-foreground"
              }`}
            >
              <span className="block font-mono text-[9px] text-accent">
                0{idx + 1}
              </span>
              <span className="block font-mono text-[11px] mt-0.5">{stage}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[var(--border-subtle)] bg-[#121513] p-3.5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
            Stage: {activeStage}
          </p>
          <p className="mt-1 text-xs text-foreground">
            {stageInfo[activeStage].detail}
          </p>
        </div>
        <div className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--border-subtle)] bg-[#0A0C0B] px-2.5 py-1.5 font-mono text-[10px] text-muted">
          <CheckCircle2 className="h-3 w-3 text-accent" />
          <span>{stageInfo[activeStage].action}</span>
        </div>
      </div>
    </div>
  );
}
