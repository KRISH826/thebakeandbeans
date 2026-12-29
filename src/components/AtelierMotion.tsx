"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Shared silky decel easing curve across the entire atelier */
export const ATELIER_EASE = [0.22, 1, 0.36, 1] as const;

/** Ultra-thin dusty-rose reading progress hairline pinned beneath the navbar */
export function ReadingProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-[72px] left-0 right-0 h-[2px] bg-gradient-to-r from-rose-brand/70 via-rose-brand to-ink/80 z-50 pointer-events-none"
    />
  );
}

/** Smooth masked line reveal — letters glide gently out from an editorial baseline */
export function MaskedLine({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] -mb-[0.06em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "105%", opacity: 0.001 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.8, delay, ease: ATELIER_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Subtle scroll-triggered editorial fade & lift (always uses amount: "some" so nothing hides) */
export function EditorialReveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: ATELIER_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
