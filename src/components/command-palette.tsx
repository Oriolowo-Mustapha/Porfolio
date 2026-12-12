"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Hash,
  Search,
  SunMoon,
  X,
} from "lucide-react";

import { projects, type Project } from "@/lib/projects";
import { nav, site } from "@/lib/site";

type PaletteItem = {
  id: string;
  group: "Sections" | "Projects" | "Actions";
  label: string;
  hint: string;
  onSelect: () => void;
};

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setActiveIndex(0);
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => {
      setActiveIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  const items = useMemo<PaletteItem[]>(() => {
    const sectionItems: PaletteItem[] = nav.map((n) => ({
      id: `section-${n.section}`,
      group: "Sections",
      label: n.label,
      hint: n.href,
      onSelect: () => {
        setOpen(false);
        router.push(n.href);
      },
    }));

    const projectItems: PaletteItem[] = (projects as readonly Project[]).map((p) => ({
      id: `project-${p.slug}`,
      group: "Projects",
      label: p.title,
      hint: p.kind ? `${p.kind} · ${p.category}` : p.category,
      onSelect: () => {
        setOpen(false);
        router.push(`/projects/${p.slug}`);
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "action-theme",
        group: "Actions",
        label: "Toggle Dark / Light theme",
        hint: "Appearance",
        onSelect: () => {
          const meta = document.querySelector('meta[name="color-scheme"]');
          const current = meta?.getAttribute("content") ?? "dark";
          const next = current === "dark" ? "light" : "dark";
          meta?.setAttribute("content", next);
          try {
            localStorage.setItem("color-scheme", next);
          } catch {
            // ignore storage errors
          }
          setOpen(false);
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: copied ? "Email copied" : "Copy email address",
        hint: site.email,
        onSelect: () => {
          navigator.clipboard?.writeText(site.email).catch(() => {});
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            setOpen(false);
          }, 500);
        },
      },
      {
        id: "action-resume",
        group: "Actions",
        label: "Open Résumé PDF",
        hint: "Document",
        onSelect: () => {
          setOpen(false);
          window.open(site.resumeUrl, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...sectionItems, ...actionItems, ...projectItems];
  }, [copied, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[14vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-md border border-rule-strong bg-paper-raised shadow-[0_28px_80px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-rule px-4 py-3.5">
          <Search className="size-4 shrink-0 text-signal" aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((i) =>
                  filtered.length ? (i + 1) % filtered.length : 0,
                );
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((i) =>
                  filtered.length
                    ? (i - 1 + filtered.length) % filtered.length
                    : 0,
                );
              } else if (e.key === "Enter" && filtered[activeIndex]) {
                e.preventDefault();
                filtered[activeIndex].onSelect();
              }
            }}
            placeholder="Jump to a section, project, or action…"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
            className="rounded-sm border border-rule p-1 text-ink-muted hover:text-ink"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </div>

        <ul className="max-h-[52vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-ink-muted">
              No matches for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item, i) => {
              const selected = i === activeIndex;
              const Icon =
                item.group === "Sections"
                  ? Hash
                  : item.id === "action-theme"
                    ? SunMoon
                    : item.id === "action-copy-email"
                      ? copied
                        ? Check
                        : Copy
                      : item.id === "action-resume"
                        ? FileText
                        : ArrowUpRight;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={item.onSelect}
                    className={`flex w-full items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-left transition-colors ${
                      selected
                        ? "bg-signal-soft text-ink"
                        : "text-ink-muted hover:bg-paper-sunken/70"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        className={`size-3.5 shrink-0 ${
                          selected ? "text-signal" : "text-ink-faint"
                        }`}
                        aria-hidden
                      />
                      <span className="truncate text-sm text-ink">
                        {item.label}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                      {item.hint}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
