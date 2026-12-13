"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Tag = "div" | "li" | "section" | "article";

/**
 * Scroll-linked fade-in / fade-out reveal wrapper powered by Framer Motion.
 * Elements smoothly fade and settle in as they enter the viewport and gently
 * fade out when scrolled away (`viewport={{ once: false }}`).
 */
export function ScrollReveal({
  as = "div",
  delay = 0,
  className = "",
  children,
}: {
  as?: Tag;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const Component = motion[as];

  return (
    <Component
      initial={{ opacity: 0, y: 22, filter: "blur(3px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
