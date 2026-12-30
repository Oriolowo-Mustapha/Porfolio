"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";

import { ScrollReveal } from "@/components/scroll-reveal";
import { sidequests } from "@/lib/sidequests";

export function SidequestsSection() {
  return (
    <section
      id="sidequests"
      aria-labelledby="sidequests-heading"
      className="relative overflow-hidden border-b border-rule bg-paper-sunken/50"
    >
      <div
        aria-hidden
        className="halftone-ember-subtle pointer-events-none absolute inset-0 opacity-20"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
        <ScrollReveal>
          <p className="inline-flex items-center gap-2 font-mono text-xs font-medium text-signal">
            <Sparkles className="size-3.5" aria-hidden />
            Side experiments
          </p>
          <h2
            id="sidequests-heading"
            className="font-display mt-2 text-4xl font-bold text-ink sm:text-5xl"
          >
            Sidequests
          </h2>
          <p className="mt-3 max-w-xl text-base text-ink-muted sm:text-lg">
            Uncommissioned builds shipped out of curiosity and real-world
            itch-scratching.
          </p>
        </ScrollReveal>

        <div className="mt-12 space-y-8">
          {sidequests.map((quest, index) => (
            <ScrollReveal key={quest.slug} delay={index * 70}>
              <article className="group grid gap-7 rounded-3xl border-2 border-rule-strong/65 bg-paper-raised p-5 shadow-[0_24px_64px_rgba(0,0,0,0.28)] transition-[transform,border-color] duration-300 ease-out-expo hover:-translate-y-1 hover:border-signal/70 sm:p-7 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-10">
                {/* Preview specimen frame */}
                <a
                  href={quest.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl border border-rule bg-paper-sunken"
                >
                  <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink">
                      <span
                        aria-hidden
                        className="size-2 rounded-full bg-signal shadow-[0_0_10px_rgba(255,90,31,0.75)]"
                      />
                      {quest.domain}
                    </span>
                    <span className="font-mono text-[11px] text-ink-faint">
                      {quest.status}
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-paper-sunken">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={quest.image}
                      alt={`${quest.title} preview`}
                      className="size-full object-cover object-top transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
                    />
                  </div>
                </a>

                {/* Editorial field note column */}
                <div className="flex flex-col items-start">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-signal/45 bg-signal-soft px-3 py-1 font-mono text-xs font-semibold text-signal">
                      Sidequest {quest.number}
                    </span>
                    <span className="font-mono text-xs text-ink-faint">
                      {quest.status}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-3xl font-bold text-ink sm:text-[2.4rem]">
                    {quest.title}
                  </h3>

                  <p className="mt-2.5 text-base font-medium text-ink sm:text-lg">
                    {quest.tagline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.98rem]">
                    {quest.description}
                  </p>

                  {/* Live engagement metrics */}
                  <dl className="mt-6 grid w-full grid-cols-3 gap-3 rounded-2xl border-2 border-rule-strong/45 bg-paper-sunken/80 p-4">
                    {quest.metrics.map((metric) => (
                      <div key={metric.label} className="min-w-0">
                        <dd className="font-display text-2xl font-bold text-ink sm:text-3xl">
                          {metric.value}
                        </dd>
                        <dt className="mt-0.5 font-mono text-[11px] text-ink-faint">
                          {metric.label}
                        </dt>
                      </div>
                    ))}
                  </dl>

                  {/* 3-item engineering highlights strip */}
                  <dl className="mt-5 grid w-full gap-3 border-t border-rule pt-5 sm:grid-cols-3">
                    {quest.highlights.map((item) => (
                      <div key={item.label} className="min-w-0">
                        <dt className="font-mono text-[11px] font-medium text-signal-deep">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-xs leading-snug text-ink-muted">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Minimal stack chips */}
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {quest.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-rule bg-paper-sunken px-2.5 py-1 font-mono text-[11px] font-medium text-ink-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Action */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={quest.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pressable inline-flex h-11 items-center gap-2 rounded-xl bg-signal px-5 text-sm font-semibold text-paper transition-colors hover:bg-signal-deep"
                    >
                      Visit live site
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
