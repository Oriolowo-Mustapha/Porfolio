"use client";

import { useEffect, useState } from "react";

function formatLagosTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

/**
 * Hydration-safe live local clock for Nigeria (WAT, UTC+1).
 * Renders a static timezone label during SSR to avoid mismatches.
 */
export function LiveTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatLagosTime());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums">
      {time ? `${time} WAT` : "WAT (UTC+1)"}
    </span>
  );
}
