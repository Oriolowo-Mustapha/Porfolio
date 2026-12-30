"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Cpu,
  FileText,
  House,
  Layers,
  MessageCircle,
  Trophy,
  User,
  type LucideIcon,
} from "lucide-react";

import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  home: House,
  skills: Cpu,
  work: Layers,
  hackathons: Trophy,
  roles: Briefcase,
  about: User,
  contact: MessageCircle,
  resume: FileText,
};

const MOBILE_SECTIONS = new Set(["top", "skills", "work", "roles", "contact"]);

type NavVariant = "icons" | "labels";

type BottomNavBarProps = {
  className?: string;
  variant?: NavVariant;
  stickyBottom?: boolean;
};

export function BottomNavBar({
  className,
  variant = "icons",
  stickyBottom = false,
}: BottomNavBarProps) {
  const pathname = usePathname();
  const showLabels = variant === "labels";
  const [activeSection, setActiveSection] = useState<string>("top");

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = nav.map((n) => n.section);
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      },
    );

    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  const currentSection = pathname.startsWith("/projects/")
    ? "work"
    : activeSection;

  const items = showLabels
    ? nav
    : nav.filter((item) => MOBILE_SECTIONS.has(item.section));

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "pill-enter flex items-center gap-0.5 rounded-full p-1.5",
        "border-2 border-dock-border bg-dock/95 backdrop-blur-xl",
        "shadow-[0_12px_32px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,225,184,0.08)]",
        stickyBottom
          ? "fixed inset-x-0 bottom-4 z-40 mx-auto w-fit max-w-[95vw]"
          : "relative z-30",
        className,
      )}
    >
      {items.map((item) => {
        const Icon = icons[item.icon] ?? House;
        const isActive = currentSection === item.section;
        return (
          <NavItem
            key={item.href}
            href={item.href}
            label={item.label}
            isActive={isActive}
            showLabels={showLabels}
            onClick={() => setActiveSection(item.section)}
          >
            <Icon size={17} strokeWidth={1.8} aria-hidden className="shrink-0" />
          </NavItem>
        );
      })}

      <NavItem
        href={site.resumeUrl}
        label="Résumé"
        isActive={false}
        showLabels={showLabels}
        external
      >
        <FileText size={17} strokeWidth={1.8} aria-hidden className="shrink-0" />
      </NavItem>
    </nav>
  );
}

function NavItem({
  href,
  label,
  isActive,
  showLabels,
  external,
  onClick,
  children,
}: {
  href: string;
  label: string;
  isActive: boolean;
  showLabels: boolean;
  external?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const className = cn(
    "pressable flex h-10 items-center rounded-full px-3",
    "transition-colors duration-200",
    isActive ? "bg-dock-active text-signal" : "text-ink-muted hover:text-ink",
  );

  const inner = (
    <>
      {children}
      {showLabels && (
        <span className="ml-1.5 whitespace-nowrap text-xs font-medium leading-none">
          {label}
        </span>
      )}
    </>
  );

  const naming = showLabels ? {} : { "aria-label": label, title: label };

  return external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...naming}
    >
      {inner}
    </a>
  ) : (
    <Link
      href={href}
      aria-current={isActive ? "location" : undefined}
      onClick={onClick}
      className={className}
      {...naming}
    >
      {inner}
    </Link>
  );
}

export default BottomNavBar;
