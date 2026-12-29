"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { LOVE_NOTES } from "@/data/menu";
import { ATELIER_EASE, EditorialReveal } from "./AtelierMotion";

export function TestimonialsBand() {
  return (
    <section className="relative py-24 sm:py-28 bg-ivory border-b border-hairline overflow-hidden">
      <div className="atelier-container relative z-10">
        <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-7 h-[1px] bg-rose-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cocoa">
                Guest Notes
              </span>
            </div>
            <h2 className="font-display font-semibold text-4xl sm:text-[46px] leading-[1.04] tracking-[-0.02em] text-ink">
              Loved by our{" "}
              <span className="italic font-medium text-rose-brand">regulars.</span>
            </h2>
          </div>
          <p className="text-sm text-cocoa font-normal max-w-xs leading-relaxed">
            Real notes from families and dessert lovers who bring our homemade bakes to their table.
          </p>
        </EditorialReveal>

        {/* Matching Stylish Elevated White Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {LOVE_NOTES.map((note, idx) => (
            <motion.figure
              key={note.author}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: ATELIER_EASE }}
              className="flex flex-col justify-between rounded-[18px] bg-white p-7 border border-hairline shadow-[0_14px_34px_-22px_rgba(26,17,14,0.18)] hover:shadow-[0_22px_44px_-20px_rgba(26,17,14,0.26)] hover:border-rose-brand/35 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-1 mb-5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className="w-4 h-4 fill-rose-brand text-rose-brand"
                    />
                  ))}
                </div>
                <blockquote className="font-display italic font-medium text-[21px] leading-[1.45] text-ink">
                  &ldquo;{note.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 pt-4 border-t border-hairline/90 flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink">
                  {note.author}
                </span>
                <span className="px-2.5 py-1 rounded-[8px] bg-parchment text-[10.5px] font-semibold text-cocoa">
                  {note.detail}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
