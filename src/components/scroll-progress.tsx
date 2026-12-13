"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin top-of-viewport Ember-to-Amber reading progress indicator.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#FF5A1F] via-[#FF9B3D] to-[#FFE1B8]"
    />
  );
}
