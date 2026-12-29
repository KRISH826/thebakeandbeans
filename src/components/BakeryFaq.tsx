"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { BAKERY_FAQS } from "@/data/menu";
import { ATELIER_EASE, EditorialReveal } from "./AtelierMotion";

export function BakeryFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative py-24 sm:py-28 bg-parchment border-b border-hairline overflow-hidden"
    >
      <div className="atelier-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <EditorialReveal className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-7 h-[1px] bg-rose-brand" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-cocoa">
                Frequently Asked
              </span>
            </div>
            <h2 className="font-display font-semibold text-4xl sm:text-[44px] leading-[1.04] tracking-[-0.02em] text-ink">
              Kitchen{" "}
              <span className="italic font-normal text-rose-brand">notes.</span>
            </h2>
            <p className="mt-4 text-sm text-cocoa font-normal leading-relaxed">
              Clear answers about our homemade baking process, eggless cakes, storage, and custom order timing.
            </p>
          </EditorialReveal>

          <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
            {BAKERY_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <span className="font-display text-[22px] sm:text-[24px] leading-snug text-ink group-hover:text-rose-brand transition-colors">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 rounded-[8px] border border-hairline group-hover:border-rose-brand flex items-center justify-center shrink-0 text-cocoa group-hover:text-rose-brand transition-colors">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" strokeWidth={1.8} />
                      ) : (
                        <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: ATELIER_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-[14.5px] text-cocoa font-normal leading-[1.78]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
