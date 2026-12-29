"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from "@/data/menu";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ProductCard } from "./ProductCard";
import { useCart } from "./CartContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type SortMode = "featured" | "price-asc" | "price-desc" | "rating";

export function CakesCatalogClient() {
  const { addItem } = useCart();

  const [category, setCategory] = useState<MenuCategory>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      const catOk = category === "All" || item.category === category;
      const queryOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && queryOk;
    });

    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, query, sort]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />

      <main className="flex-1 pt-[72px]">
        {/* Editorial Listing Banner */}
        <section className="bg-parchment/70 border-b border-hairline py-10 sm:py-14">
          <div className="atelier-container">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-muted mb-5"
            >
              <Link href="/" className="hover:text-ink transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-ink">All Cakes &amp; Bakes</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.02] tracking-[-0.02em] text-ink">
                  Homemade cakes{" "}
                  <span className="italic font-medium text-rose-brand">
                    &amp; boxes.
                  </span>
                </h1>
                <p className="mt-3 text-sm sm:text-base text-cocoa font-normal max-w-xl leading-relaxed">
                  Click any bake to choose <strong className="font-semibold text-ink">Single Slice, 1 lb, 2 lb, or 3 lb</strong> sizes, toggle eggless, and add a custom cake note.
                </p>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted shrink-0">
                Showing {filtered.length} of {MENU_ITEMS.length} items
              </p>
            </div>
          </div>
        </section>

        {/* Controls Bar (Search, Underline Category Tabs, Sort via shadcn Select) */}
        <section className="bg-ivory border-b border-hairline py-5 sm:py-6">
          <div className="atelier-container space-y-5">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search
                  className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.8}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search cheesecake, fudge cake, cookies..."
                  className="h-11 w-full rounded-[10px] border border-hairline bg-white pl-10 pr-9 text-sm text-ink placeholder:text-muted/80 outline-none transition-all focus:border-rose-brand focus:ring-2 focus:ring-rose-brand/15"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted hover:text-ink cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort (shadcn Select styled for light ivory surface) */}
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted whitespace-nowrap">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Sort
                </span>
                <div className="w-[180px]">
                  <Select value={sort} onValueChange={(v) => setSort(v as SortMode)}>
                    <SelectTrigger className="bg-white border-hairline text-ink hover:border-ink/40 hover:bg-white data-[state=open]:border-rose-brand data-[state=open]:bg-white focus:border-rose-brand focus:ring-rose-brand/15 [&>svg]:text-cocoa">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-hairline text-ink shadow-xl">
                      <SelectItem value="featured" className="text-ink focus:bg-rose-tint focus:text-ink data-[state=checked]:bg-parchment data-[state=checked]:text-ink">
                        Featured
                      </SelectItem>
                      <SelectItem value="price-asc" className="text-ink focus:bg-rose-tint focus:text-ink data-[state=checked]:bg-parchment data-[state=checked]:text-ink">
                        Price: Low to High
                      </SelectItem>
                      <SelectItem value="price-desc" className="text-ink focus:bg-rose-tint focus:text-ink data-[state=checked]:bg-parchment data-[state=checked]:text-ink">
                        Price: High to Low
                      </SelectItem>
                      <SelectItem value="rating" className="text-ink focus:bg-rose-tint focus:text-ink data-[state=checked]:bg-parchment data-[state=checked]:text-ink">
                        Top Rated
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Category Underline Tabs */}
            <div className="overflow-x-auto no-scrollbar -mb-[21px] sm:-mb-[25px]" role="tablist">
              <div className="flex items-center gap-6 sm:gap-9 min-w-max">
                {MENU_CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(cat)}
                      className={`relative pb-4 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {cat}
                      {active && (
                        <motion.span
                          layoutId="plpUnderline"
                          transition={{ type: "spring", stiffness: 360, damping: 32 }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-ink rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Product Listing Grid — 2 columns on mobile (Amazon/Flipkart style), 3 on desktop */}
        <section className="py-10 sm:py-16 bg-parchment/40">
          <div className="atelier-container">
            {filtered.length === 0 ? (
              <div className="py-20 text-center rounded-[18px] bg-white border border-hairline px-6">
                <h2 className="font-display font-semibold text-2xl text-ink">
                  No bakes match &ldquo;{query}&rdquo;
                </h2>
                <p className="mt-2 text-sm text-cocoa">
                  Try clearing your search or choosing another category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                  className="mt-6 h-10 px-6 rounded-[10px] bg-espresso text-ivory text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${category}-${sort}-${query}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-7"
                >
                  {filtered.map((item, idx) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      index={idx}
                      onQuickAdd={addItem}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
