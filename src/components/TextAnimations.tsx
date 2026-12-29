"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ATELIER_EASE } from "./AtelierMotion";

/**
 * SplitText (React Bits–inspired)
 * Per-character staggered entrance rising smoothly from a crisp baseline clip.
 */
export function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.032,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const chars = Array.from(text);

  return (
    <span className={`inline-flex flex-wrap justify-center ${className}`} aria-label={text}>
      {chars.map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em]"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0, rotate: 4 }}
            animate={{ y: "0%", opacity: 1, rotate: 0 }}
            transition={{
              duration: 0.52,
              delay: delay + idx * stagger,
              ease: ATELIER_EASE,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * BlurText (React Bits–inspired)
 * Words start softly blurred and snap cleanly into sharp editorial focus.
 */
export function BlurText({
  text,
  className = "",
  delay = 0,
  stagger = 0.08,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block"
          initial={{ opacity: 0, y: 12, filter: "blur(9px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.62,
            delay: delay + idx * stagger,
            ease: ATELIER_EASE,
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * ShinyText (React Bits / Magic UI AnimatedShinyText–inspired)
 * Sweeps a glossy rose-light reflection smoothly across typography.
 */
export function ShinyText({
  children,
  variant = "rose",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "rose" | "ink";
  className?: string;
}) {
  return (
    <span
      className={`${
        variant === "rose" ? "shiny-text-rose" : "shiny-text-ink"
      } ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * WordRotate / MorphingText (Magic UI / React Bits RotatingText–inspired)
 * Smoothly rotates phrases with subtle blur-morph vertical transitions.
 */
export function WordRotate({
  words,
  intervalMs = 1800,
  className = "",
}: {
  words: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [words.length, intervalMs]);

  return (
    <span className={`relative inline-flex overflow-hidden align-bottom ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
          transition={{ duration: 0.34, ease: ATELIER_EASE }}
          className="inline-block whitespace-nowrap"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
