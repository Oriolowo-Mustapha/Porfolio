import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { HeroMotion } from "@/components/hero-motion";
import { LiveTime } from "@/components/live-time";
import { RolesRotator } from "@/components/roles-rotator";
import { site } from "@/lib/site";

/**
 * Hero (`#top`): Confident editorial typography + seamless blended B&W portrait.
 *
 * The portrait uses `.portrait-blend` (feathered radial/bottom alpha mask +
 * `mix-blend-lighten` in dark mode) so there is zero rectangular black box.
 * Career KPI stats live in `#about`, keeping this opening viewport focused.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-rule"
    >
      {/* Subtle ambient Ember Halftone wash behind the portrait */}
      <div
        aria-hidden
        className="halftone-ember pointer-events-none absolute -right-12 top-1/2 h-[540px] w-[540px] -translate-y-1/2 opacity-25 lg:h-[700px] lg:w-[700px] lg:opacity-35"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-paper to-transparent"
      />

      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-8 px-5 pb-16 pt-6 sm:px-8 sm:pb-24 sm:pt-10 lg:grid lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-12 lg:py-20">
        {/* Seamless blended B&W portrait: above intro on mobile, right on desktop */}
        <HeroMotion
          delay={0.14}
          y={24}
          scale={0.96}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative aspect-[3/4] w-72 sm:w-80 lg:w-[27rem] xl:w-[30rem]">
            <Image
              src="/portrait-cutout.jpg"
              alt="Oriolowo Mustapha"
              fill
              priority
              quality={95}
              sizes="(min-width: 1280px) 30rem, (min-width: 1024px) 27rem, (min-width: 640px) 20rem, 18rem"
              className="hero-portrait-dark portrait-blend object-cover object-top"
            />
            <Image
              src="/headshot.jpeg"
              alt="Oriolowo Mustapha"
              fill
              priority
              quality={95}
              sizes="(min-width: 1280px) 30rem, (min-width: 1024px) 27rem, (min-width: 640px) 20rem, 18rem"
              className="hero-portrait-light portrait-blend-light scale-[1.08] object-cover object-[50%_18%]"
            />
          </div>
        </HeroMotion>

        {/* Bold, readable intro copy and primary actions */}
        <HeroMotion delay={0.04} y={18} className="order-2 flex flex-col items-start lg:order-1">
          <p className="reveal reveal-delay-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-ink-muted">
            <span aria-hidden className="h-[2px] w-7 bg-signal" />
            <span className="text-ink">Nigeria</span>
            <span aria-hidden className="text-rule-strong">/</span>
            <LiveTime />
            <span aria-hidden className="text-rule-strong">/</span>
            <a href="#contact" className="link-underline text-signal">
              Open to work
            </a>
          </p>

          <h1
            id="hero-heading"
            className="font-display mt-6 text-[clamp(3.25rem,9.5vw,6rem)] font-bold tracking-[-0.03em] text-ink"
          >
            <span className="line-mask">
              <span
                className="line-rise"
                style={{ "--line-delay": "0ms" } as CSSProperties}
              >
                Oriolowo
              </span>
            </span>
            <span className="line-mask">
              <span
                className="line-rise"
                style={{ "--line-delay": "80ms" } as CSSProperties}
              >
                Mustapha
              </span>
            </span>
          </h1>

          <div className="mt-2">
            <RolesRotator />
          </div>

          <p className="reveal reveal-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-[1.22rem]">
            I build reliable web platforms, payment APIs, and applied AI tools in{" "}
            <strong className="font-semibold text-ink">C# / .NET</strong>,{" "}
            <strong className="font-semibold text-ink">TypeScript</strong>, and{" "}
            <strong className="font-semibold text-ink">React</strong>. Strong on
            clean architecture, PostgreSQL, and shipping software that works in
            production.
          </p>

          <div className="reveal reveal-delay-3 mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="pressable group inline-flex items-center gap-2 rounded-xl bg-signal px-6 py-3.5 text-base font-semibold text-paper transition-colors duration-150 hover:bg-signal-deep"
            >
              View work
              <ArrowDownRight
                className="size-4 transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden
              />
            </a>
            <a
              href="#contact"
              className="pressable inline-flex items-center gap-2 rounded-xl border border-rule-strong/60 bg-paper-raised/80 px-6 py-3.5 text-base font-medium text-ink transition-colors duration-150 hover:border-signal hover:text-signal"
            >
              Get in touch
            </a>
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-1.5 rounded-xl px-3 py-3.5 text-base font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
            >
              Résumé
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </HeroMotion>
      </div>
    </section>
  );
}
