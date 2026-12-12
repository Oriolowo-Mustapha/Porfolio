"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { BottomNavBar } from "@/components/ui/bottom-nav-bar";

/**
 * Header carries identity and — above the mobile breakpoint — the labelled
 * navigation pill, centred.
 *
 * Exactly one `aria-label="Primary"` exists at any viewport. Below `md` this
 * element renders only the wordmark and the pill in `layout.tsx` owns
 * navigation pinned to the bottom of the screen. From `md` up that pill is
 * hidden and the labelled one is rendered here. Both are in the DOM; only one
 * is ever displayed, so assistive tech never sees the same five links twice.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full transition-colors duration-200",
        scrolled ? "bg-paper/85 backdrop-blur-md" : "bg-transparent",
      )}
    >
      {/* Full-bleed row: the wordmark is pinned to the viewport's left edge and
          the pill is centred on the viewport, so the two are independent objects
          rather than items sharing a content column. The `1fr auto 1fr` tracks
          centre the pill by construction — a fixed-width spacer was tried first
          and drifted 7px off centre, because it depends on the measured width of
          the wordmark, which changes with the font. */}
      <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
        <Link
          href="/"
          className="pressable justify-self-start font-display text-xl tracking-tight"
        >
          {site.shortName}
          <span className="text-signal">.</span>
        </Link>

        <div className="hidden xl:block">
          <BottomNavBar variant="labels" />
        </div>

        <div className="col-start-3 flex items-center gap-2 justify-self-end">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-command-palette"))
            }
            aria-label="Open command palette"
            className="pressable inline-flex h-10 items-center gap-2 rounded-full border border-rule bg-paper-raised/70 px-3 font-mono text-[11px] text-ink-muted transition-colors hover:border-signal/60 hover:text-ink"
          >
            <Search className="size-3.5" aria-hidden />
            <span className="hidden sm:inline">⌘K</span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}