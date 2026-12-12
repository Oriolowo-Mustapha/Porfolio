"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  X,
} from "lucide-react";

import { ProjectFrame } from "@/components/project-frame";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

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
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-rule-strong/60 bg-paper-raised shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            {/* Sticky folio header bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-rule bg-paper-raised/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.kind ? (
                  <span
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-semibold",
                      project.kind === "Hackathon"
                        ? "border-signal/50 bg-signal-soft text-signal"
                        : "border-signal-deep/45 bg-paper-tint text-signal-deep",
                    )}
                  >
                    {project.kind}
                  </span>
                ) : null}
                {project.hackathonName ? (
                  <span className="text-sm font-medium text-ink-muted">
                    {project.hackathonName}
                  </span>
                ) : (
                  <span className="text-sm font-medium text-ink-muted">
                    {project.category}
                  </span>
                )}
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

            {/* Book-leaf body */}
            <div className="space-y-8 p-6 sm:p-8">
              <div>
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
              </div>

              <ProjectFrame
                project={project}
                priority
                aspectClass="aspect-[16/9]"
              />

              <div className="grid gap-8 border-t border-rule pt-8 lg:grid-cols-[1.25fr_0.75fr]">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    Overview
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">
                    {project.longDescription}
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    Stack
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-rule bg-paper-sunken px-3 py-1.5 font-mono text-xs text-ink-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-rule pt-8">
                <h3 className="font-display text-2xl font-semibold text-ink">
                  Key architecture chapters
                </h3>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.modules.map((m, i) => (
                    <div
                      key={m.title}
                      className="rounded-2xl border border-rule bg-paper-sunken/70 p-5"
                    >
                      <dt className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs font-semibold tabular-nums text-signal">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-lg font-semibold text-ink">
                          {m.title}
                        </span>
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {m.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
