"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type ScrollRevealTag = "div" | "section" | "li" | "article";

/**
 * Progressive-enhancement viewport reveal for below-the-fold sections and
 * list items. Renders visible on SSR and under `prefers-reduced-motion`;
 * client-side marks off-screen items `pending` and transitions them to
 * `visible` once when scrolled into view.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ScrollRevealTag;
}) {
  const ref = useRef<HTMLDivElement & HTMLElement & HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || !("IntersectionObserver" in window)) {
      el.dataset.scrollReveal = "idle";
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.dataset.scrollReveal = "visible";
      return;
    }

    el.dataset.scrollReveal = "pending";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.scrollReveal = "visible";
            observer.unobserve(el);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    observer.observe(el);

    const handleMotionChange = () => {
      if (mq.matches) {
        el.dataset.scrollReveal = "idle";
        observer.disconnect();
      }
    };

    mq.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      mq.removeEventListener("change", handleMotionChange);
    };
  }, []);

  const style = delay
    ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
    : undefined;

  return (
    <Tag
      ref={ref}
      data-scroll-reveal="idle"
      style={style}
      className={className}
    >
      {children}
    </Tag>
  );
}
