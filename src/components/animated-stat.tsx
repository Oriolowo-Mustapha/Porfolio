import type { CSSProperties } from "react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

/**
 * Hero KPI stat with rolling vertical digit columns.
 *
 * Renders the full figure for screen readers and static fallback, while each
 * numeric character rolls smoothly into place from 0 on initial mount via CSS
 * `@starting-style` inside `prefers-reduced-motion: no-preference`.
 */
export function AnimatedStat({
  value,
  label,
  delayMs = 0,
}: {
  value: string;
  label: string;
  delayMs?: number;
}) {
  const chars = [...value];
  let digitColumn = 0;

  return (
    <div className="flex flex-col gap-1.5">
      <dd className="flex items-center font-mono text-2xl leading-[2rem] tabular-nums text-ink">
        <span className="sr-only">{value}</span>
        <span aria-hidden className="inline-flex items-center leading-none">
          {chars.map((char, index) => {
            if (!/\d/.test(char)) {
              return (
                <span key={`${index}-${char}`} className="leading-none">
                  {char}
                </span>
              );
            }

            const colDelay = delayMs + digitColumn * 90;
            digitColumn += 1;

            return (
              <span key={`${index}-${char}`} className="stat-col">
                <span
                  className="stat-strip"
                  style={
                    {
                      "--digit": Number(char),
                      "--col-delay": `${colDelay}ms`,
                    } as CSSProperties
                  }
                >
                  {DIGITS.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </span>
              </span>
            );
          })}
        </span>
      </dd>
      <dt className="label">{label}</dt>
    </div>
  );
}
