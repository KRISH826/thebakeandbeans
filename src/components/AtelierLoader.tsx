"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ATELIER_EASE } from "./AtelierMotion";
import { SplitText, ShinyText } from "./TextAnimations";
import {
  StrawberrySvg,
  CupcakeSvg,
  CookieSvg,
  CroissantSvg,
  SparkleFlourSvg,
} from "./BakeryIllustrations";

const LOADING_PHRASES = [
  "Warming the oven…",
  "Simmering fresh berries…",
  "Folding real butter…",
  "Ready from Ranjana’s kitchen",
];

const ORBIT_ITEMS = [
  { id: "berry", angle: 0, node: <StrawberrySvg className="w-7 h-8" /> },
  { id: "cupcake", angle: 90, node: <CupcakeSvg className="w-8 h-8" /> },
  { id: "cookie", angle: 180, node: <CookieSvg className="w-7 h-7" /> },
  { id: "croissant", angle: 270, node: <CroissantSvg className="w-9 h-6" /> },
];

export function AtelierLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const totalMs = 2100;
    const start = performance.now();

    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const linear = Math.min(1, elapsed / totalMs);
      // Smooth ease-out curve for the percentage ticker
      const eased = 1 - Math.pow(1 - linear, 2.2);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (pct >= 86) setPhraseIdx(3);
      else if (pct >= 58) setPhraseIdx(2);
      else if (pct >= 28) setPhraseIdx(1);
      else setPhraseIdx(0);

      if (elapsed < totalMs) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 260);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  const ringRadius = 62;
  const circumference = 2 * Math.PI * ringRadius;
  const dashOffset = circumference - (circumference * progress) / 100;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="atelier-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading The Bake & Beans"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.72, ease: ATELIER_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory px-6 select-none overflow-hidden"
        >
          {/* Magic UI–style DotPattern backdrop */}
          <div
            aria-hidden="true"
            className="loader-dot-pattern pointer-events-none absolute inset-0 opacity-75"
          />

          {/* Breathing ambient blush glow */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.5, 0.85, 0.5] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute w-[380px] h-[380px] rounded-full bg-rose-tint blur-[80px]"
          />

          {/* Corner twinkling pastry sparkles */}
          <SparkleFlourSvg className="svg-float-a pointer-events-none absolute top-[18%] left-[18%] w-12 h-12 opacity-65 hidden sm:block" />
          <SparkleFlourSvg className="svg-float-b pointer-events-none absolute bottom-[18%] right-[18%] w-12 h-12 opacity-65 hidden sm:block" />

          <div className="relative flex flex-col items-center">
            {/* Magic UI OrbitingCircles + AnimatedCircularProgressBar */}
            <div className="relative w-[224px] h-[224px] flex items-center justify-center mb-5">
              {/* Outer dashed orbit path */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-dashed border-rose-brand/35"
              />

              {/* Orbiting cute bakery SVGs */}
              <div
                aria-hidden="true"
                className="orbit-track absolute inset-2 pointer-events-none"
              >
                {ORBIT_ITEMS.map(({ id, angle, node }) => (
                  <div
                    key={id}
                    className="absolute inset-0 flex justify-center"
                    style={{ transform: `rotate(${angle}deg)` }}
                  >
                    <div className="-mt-4">
                      {/* Counter-rotate so each pastry stays upright */}
                      <div style={{ transform: `rotate(${-angle}deg)` }}>
                        <div className="orbit-counter bg-ivory/95 rounded-full p-1 shadow-xs border border-hairline/80">
                          {node}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Inner AnimatedCircularProgressBar SVG Ring */}
              <div className="relative w-[144px] h-[144px] flex items-center justify-center rounded-full bg-ivory shadow-[0_14px_40px_-18px_rgba(194,82,114,0.32)]">
                <svg
                  viewBox="0 0 144 144"
                  className="absolute inset-0 w-full h-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="72"
                    cy="72"
                    r={ringRadius}
                    fill="none"
                    stroke="#E6D9C9"
                    strokeWidth="3"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r={ringRadius}
                    fill="none"
                    stroke="#C25272"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                  />
                </svg>

                {/* Central gently bouncing official bakery logo */}
                <motion.div
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    y: [0, -4, 0],
                    rotate: [0, -2.5, 2.5, 0],
                  }}
                  transition={{
                    scale: { duration: 0.5, ease: ATELIER_EASE },
                    opacity: { duration: 0.35 },
                    y: { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="relative w-24 h-24"
                >
                  <Image
                    src="/images/logo-by-ranjana.png"
                    alt="The Bake & Beans By Ranjana Tudu"
                    fill
                    priority
                    className="object-contain"
                  />
                </motion.div>
              </div>
            </div>

            {/* React Bits SplitText letter-by-letter reveal */}
            <h1 className="font-display font-semibold text-3xl sm:text-[38px] tracking-[-0.015em] text-ink leading-none">
              <SplitText text="The Bake & Beans" delay={0.08} stagger={0.032} />
            </h1>

            {/* React Bits / Magic UI ShinyText subtitle sweep */}
            <p className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.26em]">
              <ShinyText variant="rose">By Ranjana Tudu · Home Bakery</ShinyText>
            </p>

            {/* Magic UI MorphingText / Blur-Rotate baking status phrases */}
            <div className="h-8 mt-5 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={phraseIdx}
                  initial={{ opacity: 0, y: 10, filter: "blur(7px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(7px)" }}
                  transition={{ duration: 0.32, ease: ATELIER_EASE }}
                  className="font-display italic font-semibold text-[20px] text-cocoa"
                >
                  {LOADING_PHRASES[phraseIdx]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Progress Hairline + NumberTicker percentage */}
            <div className="mt-4 w-56">
              <div className="h-[4px] w-full rounded-full bg-hairline overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-soft via-rose-brand to-bean transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                <span>Baking Fresh</span>
                <span className="tabular-nums text-ink">
                  {String(progress).padStart(2, "0")}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
