"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MORNING_LEDGER } from "@/data/menu";
import { ATELIER_EASE, EditorialReveal } from "./AtelierMotion";

export function CraftStory() {
  const ledgerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ledgerRef,
    offset: ["start 80%", "end 55%"],
  });

  // Informative live timeline line that draws downwards as user reads
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="atelier"
      className="relative py-24 sm:py-32 bg-parchment border-b border-hairline overflow-hidden"
    >
      <div className="atelier-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT: Unobstructed Flatlay Spread + Clean Seal */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(6% 0% 0% 0% round 16px)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.9, ease: ATELIER_EASE }}
              className="relative aspect-[16/10.5] overflow-hidden rounded-[16px] bg-linen border border-hairline shadow-[0_24px_56px_-36px_rgba(36,26,22,0.28)]"
            >
              <Image
                src="/images/cafe-flatlay.jpg"
                alt="Homemade bakery table spread featuring strawberry glaze cheesecake, golden butter croissants, sea salt dark chunk cookies, fresh strawberries, and blush-twine gift box"
                fill
                loading="eager"
                className="object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
              />
            </motion.div>

            <div className="mt-3.5 flex items-baseline justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-muted border-b border-hairline pb-3">
              <span>Home Kitchen Table — 09:00 AM</span>
              <span className="font-display italic normal-case tracking-normal text-[14px] text-cocoa">
                Baked, cooled &amp; ribboned fresh daily
              </span>
            </div>

            {/* Official Maker Mark Card Below Photo */}
            <EditorialReveal delay={0.12} className="mt-8 flex items-center gap-5">
              <div className="relative w-20 h-20 shrink-0 rounded-[12px] bg-ivory border border-hairline p-1.5 shadow-xs">
                <Image
                  src="/images/logo-by-ranjana.png"
                  alt="The Bake & Beans By Ranjana Tudu Official Emblem"
                  fill
                  loading="eager"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-brand">
                  Official Home Bakery Seal
                </p>
                <p className="font-display text-2xl text-ink leading-tight mt-0.5">
                  The Bake &amp; Beans
                </p>
                <p className="text-xs text-cocoa mt-0.5 font-normal">
                  Founded by Ranjana Tudu · Homemade cakes &amp; pastries, no coffee drinks served.
                </p>
              </div>
            </EditorialReveal>
          </div>

          {/* RIGHT: Editorial Narrative + Scroll-Linked Drawing Morning Ledger */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block w-7 h-[1px] bg-rose-brand" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-cocoa">
                  Our Kitchen
                </span>
              </div>

              <h2 className="font-display font-semibold text-4xl sm:text-5xl leading-[1.04] tracking-[-0.02em] text-ink">
                Whisked slow,{" "}
                <span className="italic font-normal text-rose-brand">
                  baked like home.
                </span>
              </h2>

              <p className="mt-6 text-[15px] text-cocoa font-normal leading-[1.8]">
                Born around a sunlit kitchen counter, The Bake &amp; Beans is a 100% homemade bakery devoted to honest ingredients and patient baking. Whole strawberries reduce slowly for our natural blush glaze, butter croissants rest for three days, and every box leaves tied like a keepsake.
              </p>
            </EditorialReveal>

            {/* Informative Scroll-Drawn Morning Timeline */}
            <div ref={ledgerRef} className="relative mt-10 pl-7">
              {/* Background faint rail */}
              <div
                aria-hidden="true"
                className="absolute left-[5px] top-3 bottom-3 w-[1.5px] bg-hairline"
              />
              {/* Animated dusty-rose drawing rail */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY, transformOrigin: "50% 0%" }}
                className="absolute left-[5px] top-3 bottom-3 w-[1.5px] bg-rose-brand"
              />

              <div className="divide-y divide-hairline border-t border-hairline">
                {MORNING_LEDGER.map((entry, idx) => (
                  <motion.div
                    key={entry.time}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.1,
                      ease: ATELIER_EASE,
                    }}
                    className="relative py-5 grid grid-cols-12 gap-3 items-baseline"
                  >
                    {/* Tiny timeline node aligned with drawing rail */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[27px] top-[26px] w-[11px] h-[11px] rounded-full bg-parchment border-2 border-rose-brand"
                    />
                    <span className="col-span-3 font-display italic text-xl text-rose-brand tabular-nums">
                      {entry.time}
                    </span>
                    <div className="col-span-9">
                      <h3 className="font-display font-semibold text-[20px] text-ink leading-tight">
                        {entry.title}
                      </h3>
                      <p className="text-[13px] text-cocoa font-normal leading-relaxed mt-1">
                        {entry.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
