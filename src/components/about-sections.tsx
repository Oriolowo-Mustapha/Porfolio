import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";

import { ScrollReveal } from "@/components/scroll-reveal";
import { getProject, type Project } from "@/lib/projects";
import {
  experience,
  hackathons,
  skills as skillGroups,
  type HackathonResult,
} from "@/lib/site";

export function Stack() {
  return (
    <section
      aria-labelledby="technical-skills-heading"
      className="mt-16 border-t border-rule pt-10"
    >
      <h2 id="technical-skills-heading" className="font-display text-2xl text-ink">
        Technical skills
      </h2>
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-sm font-semibold text-ink">{group.label}</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function HackathonLedgerRow({
  result,
  onOpenCaseStudy,
  delay = 0,
}: {
  result: HackathonResult;
  onOpenCaseStudy?: (project: Project) => void;
  delay?: number;
}) {
  const linkedProject = getProject(result.projectSlug);

  return (
    <ScrollReveal
      as="li"
      delay={delay}
      className="group grid gap-6 border-t border-rule py-9 transition-colors hover:bg-paper-raised/45 sm:px-5 sm:-mx-5 sm:rounded-2xl lg:grid-cols-[200px_1fr_auto] lg:items-start lg:gap-10"
    >
      {/* Left: bold placement & date */}
      <div className="flex items-baseline justify-between gap-4 lg:flex-col lg:gap-1.5">
        <p className="font-display text-3xl font-bold tabular-nums text-signal sm:text-4xl">
          {result.result}
        </p>
        <p className="font-mono text-sm text-ink-faint">{result.date}</p>
      </div>

      {/* Center: visible Hackathon name stamp + project title + impact */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-signal/35 bg-signal-soft px-3.5 py-1 text-xs font-semibold text-signal-deep">
          <Award className="size-3.5 shrink-0 text-signal" aria-hidden />
          <span>{result.event}</span>
        </div>

        <h3 className="font-display mt-4 text-3xl font-bold text-ink">
          {result.project}
        </h3>
        <p className="mt-1 text-sm font-medium text-ink-faint">
          {result.track} · {result.location}
        </p>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
          {result.summary}
        </p>
      </div>

      {/* Right: dossier trigger */}
      <div className="lg:pt-1">
        {onOpenCaseStudy && linkedProject ? (
          <button
            type="button"
            onClick={() => onOpenCaseStudy(linkedProject)}
            className="pressable inline-flex items-center gap-1.5 rounded-xl border border-rule-strong/60 bg-paper-raised px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal"
          >
            Read case study
            <ArrowUpRight className="size-4" aria-hidden />
          </button>
        ) : (
          <Link
            href={`/projects/${result.projectSlug}`}
            className="pressable inline-flex items-center gap-1.5 rounded-xl border border-rule-strong/60 bg-paper-raised px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal"
          >
            Read case study
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>
    </ScrollReveal>
  );
}

export function HackathonsSection({
  onOpenCaseStudy,
}: {
  onOpenCaseStudy?: (project: Project) => void;
}) {
  return (
    <section
      id="hackathons"
      aria-labelledby="hackathons-section-heading"
      className="relative overflow-hidden border-b border-rule bg-paper-sunken/70"
    >
      <div
        aria-hidden
        className="halftone-ember-subtle pointer-events-none absolute inset-0 opacity-25"
      />
      <div className="relative mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
        <ScrollReveal>
          <p className="font-mono text-xs font-medium text-signal">
            Competition record
          </p>
          <h2
            id="hackathons-section-heading"
            className="font-display mt-2 text-4xl font-bold text-ink sm:text-5xl"
          >
            Hackathons
          </h2>
          <p className="mt-3 max-w-xl text-base text-ink-muted sm:text-lg">
            Selected competition highlights from hackathons I have shipped in,
            spanning global finalists, podium finishes, and category wins.
          </p>
        </ScrollReveal>

        <ol className="mt-12 border-b border-rule">
          {hackathons.map((result, i) => (
            <HackathonLedgerRow
              key={`${result.event}-${result.project}`}
              result={result}
              onOpenCaseStudy={onOpenCaseStudy}
              delay={Math.min(i * 55, 165)}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Hackathons() {
  return <HackathonsSection />;
}

export function RolesSection() {
  return (
    <section
      id="roles"
      aria-labelledby="roles-section-heading"
      className="border-b border-rule"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
        <ScrollReveal>
          <p className="font-mono text-xs font-medium text-signal">Experience</p>
          <h2
            id="roles-section-heading"
            className="font-display mt-2 text-4xl font-bold text-ink sm:text-5xl"
          >
            Roles
          </h2>
          <p className="mt-3 max-w-xl text-base text-ink-muted sm:text-lg">
            Engineering positions building production APIs, payment flows, and
            relational data layers.
          </p>
        </ScrollReveal>

        <ol className="mt-12 space-y-5">
          {experience.map((job, i) => (
            <ScrollReveal
              as="li"
              key={`${job.org}-${job.start}`}
              delay={Math.min(i * 60, 180)}
              className="rounded-3xl border border-rule bg-paper-raised/85 p-6 transition-colors hover:border-signal/45 sm:p-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    {job.org}
                  </h3>
                  <p className="mt-1.5 flex flex-wrap items-center gap-2.5 text-base font-medium text-ink-muted">
                    <span className="text-ink">{job.role}</span>
                    <span className="rounded-full border border-rule bg-paper-sunken px-2.5 py-0.5 text-xs font-medium text-signal-deep">
                      {job.kind}
                    </span>
                  </p>
                </div>

                <div className="sm:text-right">
                  <p className="font-mono text-sm font-medium tabular-nums text-ink">
                    {job.start} to {job.end}
                  </p>
                  <p className="mt-1 text-sm text-ink-faint">{job.location}</p>
                </div>
              </div>

              <ul className="mt-6 max-w-3xl space-y-3 text-base leading-relaxed text-ink-muted">
                {job.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-rule pt-5">
                {job.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-rule bg-paper-sunken px-3 py-1 font-mono text-xs text-ink-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Experience() {
  return <RolesSection />;
}
