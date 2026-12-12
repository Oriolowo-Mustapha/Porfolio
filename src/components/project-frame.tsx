import Image from "next/image";

import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

/**
 * Curved HD project frame for the editorial folio deck and case studies.
 * Clean rounded corners with no generic browser dots chrome.
 */
export function ProjectFrame({
  project,
  priority = false,
  className,
  aspectClass = "aspect-[16/10]",
}: {
  project: Project;
  priority?: boolean;
  className?: string;
  aspectClass?: string;
}) {
  return (
    <div
      className={cn(
        "group/frame relative overflow-hidden rounded-2xl border border-rule/80 bg-paper-sunken transition-colors duration-300 hover:border-signal/50",
        aspectClass,
        className,
      )}
    >
      {project.image ? (
        <>
          <Image
            src={project.image}
            alt={`${project.title} interface`}
            fill
            priority={priority}
            quality={95}
            sizes="(min-width: 1200px) 760px, (min-width: 768px) 62vw, 94vw"
            className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover/frame:scale-[1.03]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"
          />
        </>
      ) : (
        <div className="halftone-ember relative flex h-full w-full flex-col justify-between p-6 sm:p-8">
          <span className="font-mono text-xs font-medium text-signal-deep">
            {project.category}
          </span>
          <div>
            <p className="font-display text-3xl text-ink sm:text-4xl">
              {project.title}
            </p>
            <p className="mt-2 font-mono text-xs text-ink-muted">
              {(project.coreStack ?? project.stack.slice(0, 4)).join(" · ")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
