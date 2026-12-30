"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";

import { ProjectFrame } from "@/components/project-frame";
import { RichOverview } from "@/components/rich-overview";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

const CHAPTER_ACCENTS = [
  "border-t-[#FF5A1F]",
  "border-t-[#FF9B3D]",
  "border-t-[#FFE1B8]",
  "border-t-[#FF7A2F]",
] as const;

export function ProjectDossierModal({
  project,
  onClose,
  onNavigate,
}: {
  project: Project | null;
  onClose: () => void;
  onNavigate?: (dir: 1 | -1) => void;
}) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && onNavigate) onNavigate(1);
      if (e.key === "ArrowLeft" && onNavigate) onNavigate(-1);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-rule-strong/60 bg-paper-raised shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            {/* Top color accent ribbon */}
            <div
              aria-hidden
              className="h-1.5 w-full bg-gradient-to-r from-[#FF5A1F] via-[#FF9B3D] to-[#FFE1B8]"
            />

            {/* Sticky folio header bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-rule bg-paper-raised/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.kind ? (
                  <span
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-semibold",
                      project.kind === "Hackathon"
                        ? "border-signal/55 bg-signal-soft text-signal"
                        : project.kind === "Product"
                          ? "border-ink/25 bg-paper-sunken text-ink"
                          : "border-signal-deep/50 bg-paper-tint text-signal-deep",
                    )}
                  >
                    {project.kind}
                  </span>
                ) : null}
                <span className="text-sm font-medium text-ink-muted">
                  {project.hackathonName ?? project.category}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {onNavigate ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigate(-1)}
                      aria-label="Previous project"
                      className="pressable inline-flex size-9 items-center justify-center rounded-full border border-rule bg-paper-sunken text-ink-muted transition-colors hover:border-signal hover:text-ink"
                    >
                      <ArrowLeft className="size-4" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(1)}
                      aria-label="Next project"
                      className="pressable inline-flex size-9 items-center justify-center rounded-full border border-rule bg-paper-sunken text-ink-muted transition-colors hover:border-signal hover:text-ink"
                    >
                      <ArrowRight className="size-4" aria-hidden />
                    </button>
                  </>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="pressable inline-flex size-9 items-center justify-center rounded-full border border-rule bg-paper-sunken text-ink transition-colors hover:border-signal hover:text-signal"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
            </div>

            {/* Animated book-leaf content switch */}
            <AnimatePresence mode="wait">
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Warm halftone header band */}
                <div className="relative overflow-hidden border-b border-rule px-6 pb-8 pt-7 sm:px-8">
                  <div
                    aria-hidden
                    className="halftone-ember pointer-events-none absolute -right-16 -top-16 h-64 w-64 opacity-30"
                  />
                  <div className="relative">
                    <h2
                      id="dossier-title"
                      className="font-display text-4xl font-bold text-ink sm:text-5xl"
                    >
                      {project.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-muted">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pressable inline-flex items-center gap-2 rounded-xl bg-signal px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-signal-deep"
                        >
                          <ExternalLink className="size-4" aria-hidden />
                          Visit live site
                        </a>
                      ) : null}
                      {project.backendUrl ? (
                        <a
                          href={project.backendUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pressable inline-flex items-center gap-2 rounded-xl border border-rule-strong/60 bg-paper-sunken px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal"
                        >
                          <Code2 className="size-4" aria-hidden />
                          Source code
                        </a>
                      ) : null}
                      {project.frontendUrl ? (
                        <a
                          href={project.frontendUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pressable inline-flex items-center gap-2 rounded-xl border border-rule-strong/60 bg-paper-sunken px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal"
                        >
                          <ArrowUpRight className="size-4" aria-hidden />
                          Frontend repo
                        </a>
                      ) : null}
                    </div>

                    {/* Quick facts strip */}
                    <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className="rounded-2xl border border-signal/30 bg-signal-soft/70 px-4 py-3">
                        <p className="text-[11px] font-medium text-signal">
                          Category
                        </p>
                        <p className="mt-1 truncate text-sm font-semibold text-ink">
                          {project.category}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-signal-deep/30 bg-paper-tint/75 px-4 py-3">
                        <p className="text-[11px] font-medium text-signal-deep">
                          Build type
                        </p>
                        <p className="mt-1 truncate text-sm font-semibold text-ink">
                          {project.kind ?? "Production"}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-rule bg-paper-sunken/85 px-4 py-3">
                        <p className="text-[11px] font-medium text-ink-faint">
                          Chapters
                        </p>
                        <p className="mt-1 font-mono text-sm font-semibold text-ink">
                          {String(project.modules.length).padStart(2, "0")} modules
                        </p>
                      </div>
                      <div className="rounded-2xl border border-rule bg-paper-sunken/85 px-4 py-3">
                        <p className="text-[11px] font-medium text-ink-faint">
                          Stack size
                        </p>
                        <p className="mt-1 font-mono text-sm font-semibold text-ink">
                          {project.stack.length} tools
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="space-y-9 p-6 sm:p-8">
                  <ProjectFrame
                    project={project}
                    priority
                    aspectClass="aspect-[16/9]"
                  />

                  <div className="grid gap-8 border-t border-rule pt-8 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="rounded-2xl border border-rule bg-paper-sunken/55 p-6">
                      <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
                        <span
                          aria-hidden
                          className="h-5 w-1.5 rounded-full bg-signal"
                        />
                        Overview
                      </h3>
                      <div className="mt-4">
                        <RichOverview project={project} />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-rule bg-paper-sunken/55 p-6">
                      <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
                        <Layers className="size-5 text-signal-deep" aria-hidden />
                        Stack
                      </h3>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {project.stack.map((tech, idx) => (
                          <li
                            key={tech}
                            className={cn(
                              "rounded-lg border px-3 py-1.5 font-mono text-xs font-medium",
                              idx < 4
                                ? "border-signal/45 bg-signal-soft text-signal"
                                : "border-rule bg-paper-raised text-ink-muted",
                            )}
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-rule pt-8">
                    <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
                      <span
                        aria-hidden
                        className="h-5 w-1.5 rounded-full bg-signal-deep"
                      />
                      Key architecture chapters
                    </h3>
                    <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                      {project.modules.map((m, i) => (
                        <motion.div
                          key={m.title}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.28,
                            delay: Math.min(i * 0.045, 0.25),
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={cn(
                            "rounded-2xl border border-t-2 border-rule bg-paper-sunken/70 p-5 transition-colors hover:bg-paper-tint/45",
                            CHAPTER_ACCENTS[i % CHAPTER_ACCENTS.length],
                          )}
                        >
                          <dt className="flex items-center gap-2.5">
                            <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-signal-soft font-mono text-[11px] font-bold tabular-nums text-signal">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="font-display text-lg font-semibold text-ink">
                              {m.title}
                            </span>
                          </dt>
                          <dd className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                            {m.detail}
                          </dd>
                        </motion.div>
                      ))}
                    </dl>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
