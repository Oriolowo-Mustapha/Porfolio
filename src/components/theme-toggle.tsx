"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "color-scheme";

function getMeta(): HTMLMetaElement | null {
  return document.querySelector('meta[name="color-scheme"]');
}

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getRenderedScheme(): "light" | "dark" {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    const content = getMeta()?.content;
    if (content === "light" || content === "dark") return content;
  }
  return getSystemScheme();
}

/**
 * Persistent two-state color-scheme toggle.
 *
 * Updates `<meta name="color-scheme">` ("light dark" | "light" | "dark"),
 * which `:root` maps to the CSS `color-scheme` property so `light-dark()`
 * tokens and native browser UI switch together. When the chosen target matches
 * the current OS preference, `localStorage` is cleared so the page returns to
 * following the system default.
 */
export function ThemeToggle() {
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      const meta = getMeta();
      if (!meta) return;
      meta.content =
        e.newValue === "light" || e.newValue === "dark"
          ? e.newValue
          : "light dark";
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleToggle = () => {
    const rendered = getRenderedScheme();
    const target = rendered === "dark" ? "light" : "dark";
    const system = getSystemScheme();
    const meta = getMeta();

    if (target === system) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      if (meta) meta.content = "light dark";
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      if (meta) meta.content = target;
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="pressable pill-enter inline-flex size-11 items-center justify-center rounded-full border border-dock-border bg-dock/85 text-ink-muted shadow-[var(--dock-shadow)] backdrop-blur-xl transition-colors duration-200 hover:text-ink"
    >
      <span className="theme-toggle-dark-prompt items-center justify-center">
        <Moon size={18} strokeWidth={1.8} aria-hidden />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="theme-toggle-light-prompt items-center justify-center">
        <Sun size={18} strokeWidth={1.8} aria-hidden />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}
