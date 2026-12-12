import Image from "next/image";

import { AnimatedStat } from "@/components/animated-stat";
import { ScrollReveal } from "@/components/scroll-reveal";
import { projects } from "@/lib/projects";
import { bio, hackathons, site } from "@/lib/site";

function Prose({
  text,
  emphasis = [],
  signal = [],
}: {
  text: string;
  emphasis?: readonly string[];
  signal?: readonly string[];
}) {
  const terms = [...emphasis, ...signal];
  if (!terms.length) return <>{text}</>;

  const pattern = new RegExp(
    `(${terms
      .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|")})`,
    "g",
  );

  return (
    <>
      {text.split(pattern).map((part, i) =>
        emphasis.includes(part) ? (
          <strong key={i} className="font-semibold text-ink">
            {part}
          </strong>
        ) : signal.includes(part) ? (
          <strong key={i} className="font-semibold text-signal">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** About section (`#about`): Circular DP portrait + moved KPI stats + bio. */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-section-heading"
      className="border-b border-rule bg-paper-sunken/70"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
        <ScrollReveal>
          <p className="font-mono text-xs font-medium text-signal">Background</p>
          <h2
            id="about-section-heading"
            className="font-display mt-2 text-4xl font-bold text-ink sm:text-5xl"
          >
            About
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
          {/* Left: Circular DP portrait + origin + moved stats */}
          <ScrollReveal className="rounded-3xl border border-rule bg-paper-raised p-6 sm:p-7">
            <div className="flex items-center gap-5">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-full border-2 border-signal/55 bg-paper-sunken sm:size-28">
                <Image
                  src="/headshot.jpeg"
                  alt="Oriolowo Mustapha"
                  fill
                  sizes="112px"
                  className="scale-110 object-cover object-[50%_18%]"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-2xl font-bold text-ink">
                  {site.name}
                </p>
                <p className="mt-1 text-sm font-medium text-signal-deep">
                  {site.role} · {site.location}
                </p>
                <p className="mt-1 text-xs text-ink-faint">
                  B.Sc. {site.degree}, FUNAAB
                </p>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-rule pt-6">
              <AnimatedStat
                value={`${site.yearsExperience}+`}
                label="Years building"
                delayMs={120}
              />
              <AnimatedStat
                value={String(projects.length).padStart(2, "0")}
                label="Total projects"
                delayMs={200}
              />
              <AnimatedStat
                value={String(hackathons.length).padStart(2, "0")}
                label="Hackathons"
                delayMs={280}
              />
              <div className="flex flex-col gap-1.5">
                <dt className="sr-only">Availability</dt>
                <dd className="flex items-center gap-2 font-mono text-2xl font-semibold tabular-nums text-ink">
                  <span
                    aria-hidden
                    className="size-2 rounded-full bg-signal"
                  />
                  Open
                </dd>
                <span className="label">{site.availability}</span>
              </div>
            </dl>
          </ScrollReveal>

          {/* Right: readable, bold prose */}
          <ScrollReveal
            delay={70}
            className="max-w-[66ch] space-y-6 text-lg leading-relaxed text-ink-muted"
          >
            {bio.map((p) => (
              <p key={p.text.slice(0, 24)}>
                <Prose text={p.text} emphasis={p.emphasis} signal={p.signal} />
              </p>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return <AboutSection />;
}
