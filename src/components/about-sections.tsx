import Link from "next/link";

import { Label, Leader } from "@/components/primitives";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HackathonResult, experience, hackathons, skills as skillGroups } from "@/lib/site";

/**
 * Technical-skills body. Rendered inside `/about`, below the biography.
 *
 * Carries its own top rule because `PageBody` stacks its children flush — this
 * is always the second section on the page, so the divider is not a prop that
 * could be forgotten at the call site.
 *
 * The stack belongs with the biography rather than the roles: these are the tools
 * this person works with, which is a fact about them, not about a job they
 * happened to hold.
 *
 * The supplied taxonomy mixes products, language versions, architectural
 * patterns, providers, and operational practices. It is therefore rendered as
 * capability prose with one restrained ochre marker per line, rather than
 * forcing a brand mark onto concepts that do not have brands.
 */
export function Stack() {
  return (
    <section
      aria-labelledby="technical-skills-heading"
      className="mt-16 border-t border-rule pt-10"
    >
      <ScrollReveal>
        <h2 id="technical-skills-heading" className="label">
          Technical skills
        </h2>
      </ScrollReveal>

      <div className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {skillGroups.map((group, i) => (
          <ScrollReveal
            key={group.label}
            delay={Math.min((i % 2) * 60, 120)}
            className="min-w-0"
          >
            <h3 className="label">{group.label}</h3>
            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => (
                <li key={item} className="min-w-0">
                  <Leader>
                    <span className="flex min-w-0 flex-1 items-start gap-2.5">
                      <span
                        aria-hidden
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-signal"
                      />
                      <span className="min-w-0 flex-1 break-words text-sm text-ink">{item}</span>
                    </span>
                  </Leader>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

/**
 * Hackathon results timeline. Rendered by `/about`, between the biography and
 * the technical stack.
 *
 * Follows the same timeline grammar as `Experience` — dated left rail, rule,
 * display heading, context line, prose — because a competition result is a
 * dated fact too. The result is the signal-coloured word; the podium project
 * links to its full project page.
 */
function HackathonEntry({
  result,
  delay = 0,
}: {
  result: HackathonResult;
  delay?: number;
}) {
  return (
    <ScrollReveal
      as="li"
      delay={delay}
      className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-10"
    >
      <div className="flex items-center gap-3 sm:w-40 sm:flex-col sm:items-start sm:gap-2">
        <span
          aria-hidden
          className="size-1.5 shrink-0 rounded-full bg-signal"
        />
        <span className="label tabular-nums">{result.date}</span>
      </div>

      <div className="border-t border-rule pt-4 sm:border-0 sm:pt-0">
        <h3 className="font-display text-2xl">
          <Link href={`/projects/${result.projectSlug}`} className="link-underline">
            {result.project}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm text-ink-muted">
          <span className="text-signal">{result.result}</span> · {result.track} ·{" "}
          {result.event} · <span className="text-ink">{result.location}</span>
        </p>

        <p className="mt-4 max-w-2xl text-ink-muted">{result.summary}</p>
      </div>
    </ScrollReveal>
  );
}

/** Hackathon wins. Rendered by /about, which owns the page chrome. */
export function Hackathons() {
  return (
    <section
      aria-labelledby="hackathons-heading"
      className="mt-16 border-t border-rule pt-10"
    >
      <ScrollReveal>
        <h2 id="hackathons-heading" className="label">
          Hackathons
        </h2>
      </ScrollReveal>

      <ol className="mt-8 space-y-14">
        {hackathons.map((result, i) => (
          <HackathonEntry
            key={`${result.event}-${result.project}`}
            result={result}
            delay={Math.min(i * 60, 180)}
          />
        ))}
      </ol>
    </section>
  );
}

/**
 * The timeline itself, shared by `/roles` and the home page.
 *
 * Split out because the two callers disagree about chrome: `/roles` sits inside
 * a `PageHero` and only needs a heading, while home needs the full section
 * treatment. Duplicating the markup to get that would mean two copies of the
 * timeline drifting apart on the first content change.
 */
function Timeline() {
  return (
    <ol className="mt-8 space-y-14">
      {experience.map((job, i) => (
        <ScrollReveal
          as="li"
          key={`${job.org}-${job.start}`}
          delay={Math.min(i * 60, 180)}
          className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-10"
        >
          <div className="flex items-center gap-3 sm:w-40 sm:flex-col sm:items-start sm:gap-2">
            <span
              aria-hidden
              className={
                job.current
                  ? "size-1.5 rounded-full bg-signal motion-safe:animate-pulse"
                  : "size-1.5 rounded-full bg-rule-strong"
              }
            />
            <span className="label tabular-nums">
              {job.start} — {job.end}
            </span>
          </div>

          <div className="border-t border-rule pt-4 sm:border-0 sm:pt-0">
            <h3 className="font-display text-2xl">{job.role}</h3>
            <p className="mt-1.5 text-sm text-ink-muted">
              <span className="text-ink">{job.org}</span> · {job.kind} ·{" "}
              {job.location}
            </p>

            <ul className="mt-5 max-w-2xl space-y-2.5">
              {job.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-ink-muted">
                  <span aria-hidden className="text-signal">
                    —
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5">
              {job.stack.map((s) => (
                <li key={s} className="label">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      ))}
    </ol>
  );
}

/** Experience timeline. Rendered by /roles, which owns the page chrome. */
export function Experience() {
  return (
    <section aria-labelledby="roles-heading">
      <ScrollReveal>
        <h2 id="roles-heading" className="label">
          Positions
        </h2>
      </ScrollReveal>
      <Timeline />
    </section>
  );
}

/**
 * Roles section for the home page. Carries the same folio chrome as
 * `ProjectIndex` so the two sections read as siblings rather than one of them
 * looking like it was pasted in.
 */
export function RolesSection() {
  return (
    <section
      id="roles"
      aria-labelledby="roles-section-heading"
      className="border-b border-rule bg-paper-sunken/60"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <ScrollReveal className="flex items-baseline gap-4">
          <Label className="text-signal tabular-nums">04</Label>
          <h2 id="roles-section-heading" className="font-display text-3xl sm:text-4xl">
            Roles
          </h2>
          <div aria-hidden className="mb-1.5 h-px flex-1 bg-rule" />
        </ScrollReveal>

        <ScrollReveal delay={60}>
          <p className="mt-6 max-w-xl text-ink-muted">
            Three years building production backends — from REST APIs and
            authentication to AI pipelines that had to hold up under real traffic.
          </p>
        </ScrollReveal>

        <Timeline />
      </div>
    </section>
  );
}