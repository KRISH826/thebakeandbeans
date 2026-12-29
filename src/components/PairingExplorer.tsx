"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { BAKE_SPOTLIGHTS } from "@/data/menu";
import { ATELIER_EASE, EditorialReveal } from "./AtelierMotion";

interface PairingExplorerProps {
  onAddById: (menuId: string) => void;
}

export function PairingExplorer({ onAddById }: PairingExplorerProps) {
  const [activeId, setActiveId] = useState(BAKE_SPOTLIGHTS[0].id);
  const current =
    BAKE_SPOTLIGHTS.find((item) => item.id === activeId) ?? BAKE_SPOTLIGHTS[0];

  return (
    <section
      id="bakes"
      className="relative py-24 sm:py-32 bg-ivory border-b border-hairline overflow-hidden"
    >
      <div className="atelier-container relative z-10">
        {/* Editorial Heading */}
        <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-7 h-[1px] bg-rose-brand" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-cocoa">
                Baking Notes
              </span>
            </div>
            <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[52px] leading-[1.02] tracking-[-0.02em] text-ink">
              Signature{" "}
              <span className="italic font-normal text-rose-brand">bakes.</span>
            </h2>
          </div>

          <p className="text-sm text-cocoa font-normal max-w-xs leading-relaxed">
            Every cake, pastry, and glaze is baked fresh from scratch in small home batches — explore each baking card below.
          </p>
        </EditorialReveal>

        {/* Single-Row Architectural Underline Tab Bar */}
        <div
          className="border-b border-hairline overflow-x-auto no-scrollbar mb-12"
          role="tablist"
          aria-label="Signature homemade bakes"
        >
          <div className="flex items-center gap-8 sm:gap-12 min-w-max">
            {BAKE_SPOTLIGHTS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`relative pb-4 text-left flex items-baseline gap-2.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="font-display italic text-sm">
                    {item.index}
                  </span>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.16em]">
                    {item.tabLabel}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="bakesUnderline"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-ink rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Gallery Folio */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.36, ease: ATELIER_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            {/* LEFT: Curtain Photo Swap */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ clipPath: "inset(4% 0% 0% 0% round 16px)", scale: 1.02 }}
                animate={{ clipPath: "inset(0% 0% 0% 0% round 16px)", scale: 1 }}
                transition={{ duration: 0.55, ease: ATELIER_EASE }}
                className="relative aspect-[4/3.6] overflow-hidden rounded-[16px] bg-parchment border border-hairline shadow-[0_22px_50px_-34px_rgba(36,26,22,0.28)]"
              >
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  loading="eager"
                  className="object-cover object-center transition-transform duration-1000 hover:scale-[1.04]"
                />
              </motion.div>
              <div className="mt-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-muted">
                <span>Folio {current.index} / 04</span>
                <span>{current.method}</span>
              </div>
            </div>

            {/* RIGHT: Printed Menu Baking Card */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-5">
                <h3 className="font-display font-semibold text-3xl sm:text-4xl text-ink leading-[1.08]">
                  {current.title}
                </h3>
                <span className="font-display text-2xl text-ink shrink-0 tabular-nums">
                  {current.price.split(" ")[0]}
                </span>
              </div>

              <p className="mt-5 text-[15px] text-cocoa font-normal leading-relaxed">
                {current.subtitle}
              </p>

              {/* Hairline Specification Table */}
              <dl className="mt-7 divide-y divide-hairline border-y border-hairline text-sm">
                {[
                  { label: "Ingredients", value: current.ingredients, sub: undefined },
                  { label: "Flavor Profile", value: current.tastingNotes, sub: undefined },
                  {
                    label: current.servingTip,
                    value: current.servingDetail,
                    sub: undefined,
                  },
                ].map((row, rIdx) => (
                  <motion.div
                    key={row.label}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.08 + rIdx * 0.06,
                      ease: ATELIER_EASE,
                    }}
                    className="py-3.5 grid grid-cols-12 gap-3 items-baseline"
                  >
                    <dt className="col-span-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      {row.label}
                    </dt>
                    <dd className="col-span-8 text-ink font-normal">
                      {row.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>

              {/* Animated Sensory Dots */}
              <div className="mt-7 grid grid-cols-3 gap-6">
                {current.sensory.map((s, sIdx) => (
                  <div key={s.label}>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      {s.label}
                    </p>
                    <div
                      className="flex items-center gap-1.5 mt-2"
                      aria-label={`${s.score} out of 5`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <motion.span
                          key={i}
                          initial={{ scale: 0.4, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.16 + sIdx * 0.06 + i * 0.04,
                            ease: ATELIER_EASE,
                          }}
                          className={`w-2 h-2 rounded-full ${
                            i < s.score ? "bg-rose-brand" : "bg-hairline"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-cocoa mt-1.5 font-display italic text-[14px]">
                      {s.descriptor}
                    </p>
                  </div>
                ))}
              </div>

              {/* Baker's Note */}
              <motion.blockquote
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="mt-7 pl-5 border-l-2 border-rose-brand/70 font-display italic text-[18px] leading-relaxed text-ink/90"
              >
                &ldquo;{current.ranjanaQuote}&rdquo;
                <footer className="not-italic font-sans text-[10px] uppercase tracking-[0.2em] text-muted mt-2">
                  Ranjana Tudu — Home Baker &amp; Founder
                </footer>
              </motion.blockquote>

              {/* Action */}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <motion.button
                  type="button"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onAddById(current.menuId)}
                  className="inline-flex items-center gap-2.5 h-[48px] px-7 rounded-[10px] bg-ink hover:bg-rose-brand text-ivory text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                  Add to Bakery Box
                </motion.button>
                <a
                  href="#menu"
                  className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cocoa hover:text-ink transition-colors"
                >
                  View Full Menu
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
