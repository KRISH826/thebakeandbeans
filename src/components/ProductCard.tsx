"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus, Check, Snowflake, Flame, Gift, Sparkles, Star } from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { ATELIER_EASE } from "./AtelierMotion";

const BADGE_CLASSES: Record<MenuItem["badge"]["tone"], string> = {
  rose: "bg-[#FCE4EB] text-[#6B2138] border-[#F0B9CA]",
  espresso: "bg-espresso text-[#FBF3E0] border-espresso",
  butter: "bg-[#FFF0CC] text-[#4B3118] border-[#EAD09B]",
  porcelain: "bg-[#E9F1F4] text-[#28404B] border-[#C9DAE1]",
};

function ServeIcon({ code }: { code: string }) {
  if (code === "01" || code === "05") {
    return <Snowflake className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#5E7E8C] shrink-0" strokeWidth={1.8} />;
  }
  if (code === "03" || code === "04") {
    return <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#B86A2E] shrink-0" strokeWidth={1.8} />;
  }
  if (code === "06") {
    return <Gift className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-brand shrink-0" strokeWidth={1.8} />;
  }
  return <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-brand shrink-0" strokeWidth={1.8} />;
}

interface ProductCardProps {
  item: MenuItem;
  index?: number;
  onQuickAdd: (item: MenuItem) => void;
}

export function ProductCard({ item, index = 0, onQuickAdd }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickAdd(item);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1150);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index, 5) * 0.035,
        ease: ATELIER_EASE,
      }}
      className="group flex flex-col rounded-[14px] sm:rounded-[18px] bg-white border border-hairline overflow-hidden shadow-[0_12px_30px_-22px_rgba(26,17,14,0.18)] hover:shadow-[0_24px_48px_-20px_rgba(26,17,14,0.28)] hover:border-rose-brand/35 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Full-bleed linkable product photo */}
      <Link
        href={`/cakes/${item.slug}`}
        className="relative block aspect-[4/3.1] sm:aspect-[4/2.95] overflow-hidden bg-parchment"
        aria-label={`View ${item.name} sizes and details`}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          loading="eager"
          className={`object-cover ${item.imagePosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/14 to-transparent"
        />

        {/* Top-left badge */}
        <span
          className={`absolute top-2 left-2 sm:top-3.5 sm:left-3.5 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-[6px] sm:rounded-[8px] text-[8.5px] sm:text-[10px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] border shadow-xs ${BADGE_CLASSES[item.badge.tone]}`}
        >
          {item.badge.label}
        </span>

        {/* Top-right price pill */}
        <span className="absolute top-2 right-2 sm:top-3.5 sm:right-3.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-[6px] sm:rounded-[8px] bg-ivory/96 backdrop-blur-xs text-ink font-sans font-bold text-[11px] sm:text-[13px] border border-hairline/80 shadow-xs tabular-nums">
          ₹{item.price}
        </span>

        {/* Hover note on desktop */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out bg-espresso/90 backdrop-blur-xs px-4 py-2 text-[10.5px] font-semibold tracking-[0.1em] uppercase text-ivory"
        >
          {item.variants.length} size options · View details
        </div>
      </Link>

      {/* Card body (clean Amazon/Flipkart-friendly 2-col density on mobile, airy on desktop) */}
      <div className="flex flex-col flex-1 p-3 sm:p-5 lg:p-6">
        <div className="flex items-center justify-between gap-1.5 mb-1 sm:mb-2">
          <span className="text-[9px] sm:text-[10.5px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-rose-brand truncate">
            {item.category}
          </span>
          <span className="hidden xs:inline-flex items-center gap-0.5 text-[10.5px] font-semibold text-cocoa shrink-0">
            <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-rose-brand text-rose-brand" />
            {item.rating.toFixed(1)}
          </span>
        </div>

        <Link href={`/cakes/${item.slug}`} className="block">
          <h3 className="font-display font-semibold text-[17px] sm:text-[22px] lg:text-[24px] leading-[1.16] text-ink group-hover:text-rose-brand transition-colors line-clamp-2">
            {item.name}
          </h3>
        </Link>

        <p className="mt-1.5 sm:mt-2 text-[11.5px] sm:text-[13.5px] text-cocoa font-normal leading-[1.5] sm:leading-[1.65] line-clamp-2 sm:line-clamp-3 flex-1">
          {item.shortDesc}
        </p>

        {/* Subtle variant count hint */}
        <p className="mt-2 text-[10px] sm:text-[11px] font-medium text-muted">
          {item.variants.length > 1
            ? `${item.variants[0].label} – ${item.variants[item.variants.length - 1].label}`
            : item.variants[0].label}
        </p>

        {/* Action row */}
        <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-hairline/90 flex items-center justify-between gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted min-w-0 truncate">
            <ServeIcon code={item.code} />
            <span className="truncate">{item.serveWith}</span>
          </span>

          <Link
            href={`/cakes/${item.slug}`}
            className="sm:hidden text-[10.5px] font-semibold text-cocoa hover:text-rose-brand underline underline-offset-2 whitespace-nowrap"
          >
            Sizes
          </Link>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={handleAdd}
            className={`shrink-0 inline-flex items-center justify-center gap-1 h-8 sm:h-9 px-2.5 sm:px-4 rounded-[8px] sm:rounded-[10px] text-[11px] sm:text-[12px] font-semibold transition-colors cursor-pointer shadow-xs ${
              added
                ? "bg-sage text-ivory"
                : "bg-espresso hover:bg-rose-brand text-ivory"
            }`}
            aria-label={`Add ${item.name} to bakery box`}
          >
            {added ? (
              <>
                <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={2.3} />
                Added
              </>
            ) : (
              <>
                <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={2.2} />
                Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
