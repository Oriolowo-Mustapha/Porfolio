"use client";

import { useCallback, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";

import { ProjectFrame } from "@/components/project-frame";
import { ScrollReveal } from "@/components/scroll-reveal";
import { showcaseProjects, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

function BookSpreadCard({
  project,
  onSwipe,
  onOpenCaseStudy,
}: {
  project: Project;
  onSwipe: (dir: 1 | -1) => void;
  onOpenCaseStudy: (project: Project) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-280, 0, 280], [-5, 0, 5]);
  const opacity = useTransform(x, [-340, 0, 340], [0.55, 1, 0.55]);

  function handleDragEnd(
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) {
    if (info.offset.x < -80 || info.velocity.x < -480) {
      onSwipe(1);
    } else if (info.offset.x > 80 || info.velocity.x > 480) {
      onSwipe(-1);
    }
  }

  const tags = (project.coreStack ?? project.stack).slice(0, 4);

  return (
    <motion.article
      key={project.slug}
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.4}
      onDragEnd={handleDragEnd}
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -120, scale: 0.95, rotate: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      className="relative z-30 grid cursor-grab touch-pan-y gap-6 rounded-3xl border border-rule-strong/55 bg-paper-raised p-5 shadow-[0_28px_70px_rgba(0,0,0,0.45)] active:cursor-grabbing sm:p-7 lg:grid-cols-[1.18fr_0.82fr] lg:items-center lg:gap-9"
    >
      {/* Curved HD screenshot showcase */}
      <ProjectFrame project={project} aspectClass="aspect-[16/10]" />

      {/* Editorial copy column */}
      <div className="flex flex-col items-start">
        <div className="flex flex-wrap items-center gap-2.5">
          {project.kind ? (
            <span
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold",
                project.kind === "Hackathon"
                  ? "border-signal/50 bg-signal-soft text-signal"
                  : project.kind === "Product"
                    ? "border-ink/25 bg-paper-sunken text-ink"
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
          ) : null}
        </div>

        <h3 className="font-display mt-5 text-3xl font-bold text-ink sm:text-[2.5rem]">
          {project.title}
        </h3>

        <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-[1.08rem]">
          {project.description}
        </p>

        {/* Minimal core stack tags */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-rule bg-paper-sunken px-3 py-1 font-mono text-xs font-medium text-ink-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="pressable group inline-flex items-center gap-2 rounded-xl bg-signal px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-signal-deep"
          >
            Open case study
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </button>

          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
            >
              <ExternalLink className="size-4" aria-hidden />
              Live site
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export function WorkShowcase({
  onOpenCaseStudy,
}: {
  onOpenCaseStudy: (project: Project) => void;
}) {
  const [index, setIndex] = useState(0);
  const total = showcaseProjects.length;

  const step = useCallback(
    (dir: 1 | -1) => {
      setIndex((prev) => (prev + dir + total) % total);
    },
    [total],
  );

  const active = showcaseProjects[index];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-rule"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
        <ScrollReveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-signal">
              Featured builds
            </p>
            <h2
              id="work-heading"
              className="font-display mt-2 text-4xl font-bold text-ink sm:text-5xl"
            >
              Selected work
            </h2>
            <p className="mt-3 max-w-xl text-base text-ink-muted sm:text-lg">
              Every hackathon build plus my latest client contract. Swipe the
              folio or use the arrows to flip through.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-display text-2xl font-semibold tabular-nums text-ink">
              {String(index + 1).padStart(2, "0")}
              <span className="text-ink-faint">
                {" "}
                / {String(total).padStart(2, "0")}
              </span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous project"
                className="pressable inline-flex size-11 items-center justify-center rounded-full border border-rule-strong/60 bg-paper-raised text-ink transition-colors hover:border-signal hover:text-signal"
              >
                <ArrowLeft className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next project"
                className="pressable inline-flex size-11 items-center justify-center rounded-full bg-signal text-paper transition-colors hover:bg-signal-deep"
              >
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Stacked editorial folio deck */}
        <ScrollReveal delay={90} className="relative mt-12 pb-8 pt-2">
          {/* Peeking book pages behind the active spread */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-8 bottom-0 top-10 z-10 rotate-[1.4deg] rounded-3xl border border-rule/50 bg-paper-sunken opacity-55"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-4 bottom-4 top-6 z-20 rotate-[-0.8deg] rounded-3xl border border-rule/80 bg-paper-raised/75 opacity-80"
          />

          <AnimatePresence mode="popLayout" initial={false}>
            <BookSpreadCard
              key={active.slug}
              project={active}
              onSwipe={step}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          </AnimatePresence>
        </ScrollReveal>

        {/* Subtle chapter selector dots / titles */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          {showcaseProjects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => setIndex(i)}
              className={cn(
                "pressable rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                i === index
                  ? "bg-signal-soft text-signal border border-signal/40"
                  : "border border-transparent text-ink-faint hover:border-rule hover:text-ink-muted",
              )}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
