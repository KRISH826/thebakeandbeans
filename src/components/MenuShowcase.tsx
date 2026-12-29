"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";
import { EditorialReveal } from "./AtelierMotion";
import { ProductCard } from "./ProductCard";

interface MenuShowcaseProps {
  onAddItem: (item: MenuItem) => void;
}

export function MenuShowcase({ onAddItem }: MenuShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>("All");

  const visibleItems =
    selectedCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="menu"
      className="relative py-16 sm:py-24 lg:py-28 bg-parchment/60 border-b border-hairline overflow-hidden"
    >
      <div className="atelier-container relative z-10">
        {/* Header + Filter Bar */}
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-6 sm:pb-8 border-b border-hairline mb-8 sm:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-7 h-[1px] bg-rose-brand" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cocoa">
                Daily Bakery Menu
              </span>
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl lg:text-[52px] leading-[1.04] tracking-[-0.02em] text-ink">
              Fresh from{" "}
              <span className="italic font-medium text-rose-brand">
                our oven.
              </span>
            </h2>
          </div>

          {/* Single-Row Underline Filter Tabs */}
          <div
            className="overflow-x-auto no-scrollbar -mb-[25px] sm:-mb-[33px]"
            role="tablist"
            aria-label="Filter bakery menu by category"
          >
            <div className="flex items-center gap-6 sm:gap-9 min-w-max">
              {MENU_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative pb-4 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {category}
                    {active && (
                      <motion.span
                        layoutId="menuUnderline"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-ink rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </EditorialReveal>

        {/* Smooth zero-lag crossfade grid (zero layout warping/jumping) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-7"
          >
            {visibleItems.map((item, idx) => (
              <ProductCard
                key={item.id}
                item={item}
                index={idx}
                onQuickAdd={onAddItem}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Standardized "View More" CTA routing to dedicated /cakes catalog page */}
        <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-hairline">
          <p className="text-xs sm:text-sm text-cocoa font-normal text-center sm:text-left">
            Need a <strong className="font-semibold text-ink">1 lb, 2 lb, or 3 lb</strong> celebration cake or custom eggless box?
          </p>

          <Link
            href="/cakes"
            className="group inline-flex items-center justify-center gap-2.5 h-[48px] px-7 rounded-[10px] bg-espresso hover:bg-rose-brand text-ivory text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap shadow-sm transition-colors w-full sm:w-auto"
          >
            View More Cakes &amp; Sizes
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
