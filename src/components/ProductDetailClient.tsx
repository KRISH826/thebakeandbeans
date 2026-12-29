"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Star,
  Plus,
  Minus,
  Check,
  ShieldCheck,
  Clock,
  Leaf,
  Sparkles,
  ShoppingBag,
} from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ProductCard } from "./ProductCard";
import { useCart } from "./CartContext";

interface ProductDetailClientProps {
  item: MenuItem;
  related: MenuItem[];
}

export function ProductDetailClient({ item, related }: ProductDetailClientProps) {
  const { addItem, openDrawer } = useCart();

  const [activeImage, setActiveImage] = useState(item.gallery[0] ?? item.image);
  const [selectedVariantId, setSelectedVariantId] = useState(
    item.variants[1]?.id ?? item.variants[0].id
  );
  const [eggless, setEggless] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [cakeMessage, setCakeMessage] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant =
    item.variants.find((v) => v.id === selectedVariantId) ?? item.variants[0];
  const lineTotal = activeVariant.price * quantity;

  const isCake =
    item.category === "Cheesecakes" || item.category === "Layer Cakes";

  const handleAdd = () => {
    addItem(item, {
      variantId: activeVariant.id,
      eggless,
      cakeMessage: cakeMessage.trim() || undefined,
      quantity,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />

      <main className="flex-1 pt-[72px]">
        {/* Breadcrumb */}
        <div className="border-b border-hairline bg-parchment/50 py-3.5">
          <div className="atelier-container">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted overflow-x-auto no-scrollbar whitespace-nowrap"
            >
              <Link href="/" className="hover:text-ink transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              <Link href="/cakes" className="hover:text-ink transition-colors">
                All Cakes
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              <span className="text-ink truncate">{item.name}</span>
            </nav>
          </div>
        </div>

        {/* Product Detail Two-Column Stage */}
        <section className="py-8 sm:py-14 bg-ivory border-b border-hairline">
          <div className="atelier-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
              {/* LEFT: Gallery */}
              <div className="lg:col-span-6 space-y-3.5">
                <div className="relative aspect-[4/3.6] overflow-hidden rounded-[18px] bg-parchment border border-hairline shadow-[0_20px_50px_-28px_rgba(26,17,14,0.22)]">
                  <Image
                    src={activeImage}
                    alt={item.name}
                    fill
                    priority
                    className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-[8px] bg-ivory/95 text-ink text-[10.5px] font-bold uppercase tracking-[0.14em] border border-hairline shadow-xs">
                    {item.badge.label}
                  </span>
                </div>

                {/* Thumbnail Selector */}
                {item.gallery.length > 1 && (
                  <div className="grid grid-cols-4 gap-3">
                    {item.gallery.map((src) => {
                      const active = activeImage === src;
                      return (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setActiveImage(src)}
                          className={`relative aspect-square rounded-[12px] overflow-hidden border-2 transition-all cursor-pointer ${
                            active
                              ? "border-rose-brand shadow-sm"
                              : "border-hairline hover:border-cocoa/50 opacity-80 hover:opacity-100"
                          }`}
                          aria-label="Preview product angle"
                        >
                          <Image
                            src={src}
                            alt={`${item.name} preview`}
                            fill
                            className="object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Trust Chips */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                  {[
                    { icon: ShieldCheck, label: "No Premixes" },
                    { icon: Leaf, label: "Eggless Option" },
                    { icon: Clock, label: "Baked Fresh" },
                    { icon: Sparkles, label: "Hand Finished" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center justify-center gap-1.5 rounded-[12px] bg-parchment/60 border border-hairline py-3 px-2 text-center"
                    >
                      <Icon className="w-4 h-4 text-rose-brand" strokeWidth={1.8} />
                      <span className="text-[10.5px] font-semibold text-ink">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT: Standardized Variant & Purchase Configurator */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-rose-brand">
                    {item.category}
                  </span>
                  <div className="inline-flex items-center gap-1.5 rounded-[8px] bg-parchment px-2.5 py-1 border border-hairline text-xs font-semibold text-ink">
                    <Star className="w-3.5 h-3.5 fill-rose-brand text-rose-brand" />
                    <span>{item.rating.toFixed(1)}</span>
                    <span className="text-muted font-normal">
                      ({item.reviewCount} reviews)
                    </span>
                  </div>
                </div>

                <h1 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[46px] leading-[1.06] tracking-[-0.02em] text-ink">
                  {item.name}
                </h1>

                {/* Dynamic Price Row */}
                <div className="mt-4 pb-5 border-b border-hairline flex items-baseline gap-3">
                  <span className="font-display font-bold text-3xl sm:text-4xl text-ink tabular-nums">
                    ₹{activeVariant.price}
                  </span>
                  <span className="text-xs sm:text-sm text-cocoa font-medium">
                    for {activeVariant.label} · {activeVariant.serves}
                  </span>
                </div>

                <p className="mt-5 text-[14.5px] sm:text-[15px] text-cocoa leading-[1.72] font-normal">
                  {item.fullDesc}
                </p>

                {/* Weight / Size Picker (1 Pound, 2 Pound, 3 Pound, Slice / Box sizes) */}
                <div className="mt-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink mb-3">
                    Select Weight / Size
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {item.variants.map((variant) => {
                      const active = variant.id === selectedVariantId;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={`text-left rounded-[12px] p-3.5 border transition-all cursor-pointer ${
                            active
                              ? "border-ink bg-espresso text-ivory shadow-sm"
                              : "border-hairline bg-white hover:border-rose-brand/50 text-ink"
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-semibold text-[13px] sm:text-sm">
                              {variant.label}
                            </span>
                            <span
                              className={`font-sans font-bold text-xs sm:text-[13px] tabular-nums ${
                                active ? "text-rose-soft" : "text-ink"
                              }`}
                            >
                              ₹{variant.price}
                            </span>
                          </div>
                          <span
                            className={`block text-[11px] mt-1 ${
                              active ? "text-ivory/75" : "text-muted"
                            }`}
                          >
                            {variant.serves}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Preference Toggle (Classic vs 100% Eggless) */}
                {item.egglessAvailable && (
                  <div className="mt-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink mb-2.5">
                      Dietary Preference
                    </p>
                    <div className="inline-flex p-1 rounded-[10px] bg-parchment border border-hairline">
                      <button
                        type="button"
                        onClick={() => setEggless(false)}
                        className={`px-4 py-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer ${
                          !eggless
                            ? "bg-white text-ink shadow-xs"
                            : "text-cocoa hover:text-ink"
                        }`}
                      >
                        Classic Homemade
                      </button>
                      <button
                        type="button"
                        onClick={() => setEggless(true)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer ${
                          eggless
                            ? "bg-sage text-ivory shadow-xs"
                            : "text-cocoa hover:text-ink"
                        }`}
                      >
                        <Leaf className="w-3.5 h-3.5" />
                        100% Eggless
                      </button>
                    </div>
                  </div>
                )}

                {/* Optional Message on Cake */}
                {isCake && (
                  <label className="block mt-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink block mb-2">
                      Message on Cake (Optional)
                    </span>
                    <input
                      type="text"
                      maxLength={40}
                      value={cakeMessage}
                      onChange={(e) => setCakeMessage(e.target.value)}
                      placeholder="e.g. Happy Birthday Ananya"
                      className="h-11 w-full rounded-[10px] border border-hairline bg-white px-4 text-sm text-ink placeholder:text-muted/70 outline-none transition-all focus:border-rose-brand focus:ring-2 focus:ring-rose-brand/15"
                    />
                  </label>
                )}

                {/* Quantity + Add to Box CTA */}
                <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="inline-flex items-center justify-between sm:justify-center rounded-[10px] border border-hairline bg-white h-12 px-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-9 h-9 rounded-[8px] hover:bg-parchment flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-bold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="w-9 h-9 rounded-[8px] hover:bg-parchment flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={handleAdd}
                    className={`flex-1 h-12 px-6 rounded-[10px] inline-flex items-center justify-center gap-2.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-sm ${
                      justAdded
                        ? "bg-sage text-ivory"
                        : "bg-espresso hover:bg-rose-brand text-ivory"
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" strokeWidth={2.2} />
                        Added to Bakery Box
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        Add to Box — ₹{lineTotal}
                      </>
                    )}
                  </motion.button>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-cocoa">
                  <span>{item.notice}</span>
                  <button
                    type="button"
                    onClick={openDrawer}
                    className="font-semibold text-rose-brand hover:text-ink underline underline-offset-2 cursor-pointer"
                  >
                    Open Bakery Box
                  </button>
                </div>

                {/* Highlights List */}
                <div className="mt-8 pt-6 border-t border-hairline">
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink mb-3">
                    Kitchen Highlights
                  </h2>
                  <ul className="space-y-2 text-sm text-cocoa">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-rose-brand shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Standardized Specs Table */}
                <dl className="mt-8 divide-y divide-hairline border-y border-hairline text-sm">
                  {[
                    { label: "Shelf Life", value: item.shelfLife },
                    { label: "Storage Guide", value: item.storage },
                    { label: "Allergens", value: item.allergens },
                    { label: "Advance Notice", value: item.notice },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="py-3.5 grid grid-cols-12 gap-3 items-baseline"
                    >
                      <dt className="col-span-4 text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">
                        {row.label}
                      </dt>
                      <dd className="col-span-8 text-ink font-normal">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Related Homemade Creations (2-col mobile, 4-col desktop) */}
        <section className="py-16 sm:py-20 bg-parchment/55">
          <div className="atelier-container">
            <div className="flex items-baseline justify-between gap-4 mb-8">
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-ink">
                You may also{" "}
                <span className="italic font-medium text-rose-brand">love.</span>
              </h2>
              <Link
                href="/cakes"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-cocoa hover:text-ink underline underline-offset-4 whitespace-nowrap"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {related.map((rel, idx) => (
                <ProductCard
                  key={rel.id}
                  item={rel}
                  index={idx}
                  onQuickAdd={addItem}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
