"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

import { roleTitles } from "@/lib/site";
import { cn } from "@/lib/utils";

/** How long each title holds before rolling out. */
const ROTATE_MS = 4200;

/** How many distinct titles there are — computed once, not per tick. */
const TITLE_COUNT = roleTitles.length;

type Tick = { index: number; prev: number | null };

/**
 * Rotating role titles in the hero.
 *
 * The swap reads like a roll of paper: the active title sits in place while
 * the previous one exits upward with a slight blur, and every other title
 * waits below the fold for its turn. Outgoing keeps its upward exit so the
 * two always read as one continuous roll rather than independent fades.
 *
 * Accessibility notes:
 *  - The full list is rendered once for assistive tech in a visually hidden
 *    element, and the animated copy is `aria-hidden`. Otherwise the rotation
 *    would announce a different job title on every cycle.
 *  - Under `prefers-reduced-motion` nothing rotates; all four show at once.
 *  - Rotation is driven by an interval and paused while the tab is hidden, so
 *    a backgrounded tab does not keep a timer alive.
 */
export function RolesRotator() {
  const [tick, setTick] = useState<Tick>({ index: 0, prev: null });
  const [reduce, setReduce] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduce || paused) return;

    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setTick((t) => ({
        index: (t.index + 1) % TITLE_COUNT,
        prev: t.index,
      }));
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, [reduce, paused]);

  if (reduce) {
    return (
      <>
        <span className="sr-only">
          {roleTitles.join(", ")}.
        </span>
        <p aria-hidden className="font-display mt-4 text-2xl leading-tight sm:text-3xl">
          {roleTitles.map((r) => (
            <span key={r} className="block">
              {r}
            </span>
          ))}
        </p>
      </>
    );
  }

  const rollState = (i: number) => {
    if (i === tick.index) {
      return "translate-y-0 opacity-100 blur-0";
    }
    // A single unit of delay lets the outgoing title get moving before its
    // successor follows, so the roll visibly has a before and an after
    // instead of both titles crossing at the same instant.
    if (i === tick.prev) {
      return "delay-100 -translate-y-[110%] opacity-0 blur-[2px]";
    }
    return "delay-300 translate-y-[110%] opacity-0 blur-[2px]";
  };

  return (
    <>
      <span className="sr-only">{roleTitles.join(", ")}.</span>
      <div className="mt-3 flex items-center gap-3">
        <p
          aria-hidden
          className="font-display relative h-[1.3em] w-[19rem] overflow-hidden text-xl font-medium leading-tight text-signal-deep sm:w-[24rem] sm:text-2xl"
        >
          {roleTitles.map((role, i) => (
            <span
              key={role}
              className={cn(
                "absolute inset-0 will-change-[translate,opacity,filter]",
                "transition-[opacity,translate,transform,filter] duration-300 ease-out-expo",
                rollState(i),
              )}
            >
              {role}
            </span>
          ))}
        </p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play role rotation" : "Pause role rotation"}
          title={paused ? "Play role rotation" : "Pause role rotation"}
          className="pressable inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-rule bg-paper-raised/70 text-ink-faint transition-colors duration-150 hover:border-signal hover:text-signal"
        >
          {paused ? (
            <Play className="size-3" aria-hidden />
          ) : (
            <Pause className="size-3" aria-hidden />
          )}
        </button>
      </div>
    </>
  );
}
