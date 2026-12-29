"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Check, Trash2 } from "lucide-react";
import { ATELIER_EASE } from "./AtelierMotion";
import type { CartEntry } from "./CartContext";

interface TastingBoxDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

const FREE_RIBBON_THRESHOLD = 750;

export function TastingBoxDrawer({
  open,
  onClose,
  entries,
  onUpdateQty,
  onRemove,
  onClear,
}: TastingBoxDrawerProps) {
  const [giftNote, setGiftNote] = useState("");
  const [reserved, setReserved] = useState(false);

  const subtotal = entries.reduce(
    (sum, e) => sum + e.unitPrice * e.quantity,
    0
  );
  const progress = Math.min(
    100,
    Math.round((subtotal / FREE_RIBBON_THRESHOLD) * 100)
  );
  const unlockedRibbon = subtotal >= FREE_RIBBON_THRESHOLD;

  const handleClose = () => {
    onClose();
    if (reserved) {
      window.setTimeout(() => {
        setReserved(false);
        setGiftNote("");
        onClear();
      }, 280);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-espresso/50 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: ATELIER_EASE }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-ivory text-ink border-l border-hairline flex flex-col shadow-2xl"
            aria-label="Your bakery box"
          >
            {/* Header */}
            <div className="px-6 sm:px-7 py-5 border-b border-hairline flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                  Your Selection
                </p>
                <h2 className="font-display font-semibold text-2xl text-ink mt-0.5">
                  Bakery Box
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-9 h-9 rounded-[10px] border border-hairline hover:border-ink flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close bakery box"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Complimentary Ribbon Progress */}
            {!reserved && (
              <div className="px-6 sm:px-7 py-4 border-b border-hairline bg-parchment/60">
                <p className="text-[11.5px] text-cocoa mb-2.5">
                  {unlockedRibbon ? (
                    <span className="text-ink font-semibold">
                      Complimentary blush cotton ribbon &amp; note card included.
                    </span>
                  ) : (
                    <>
                      Add{" "}
                      <span className="text-ink font-semibold tabular-nums">
                        ₹{FREE_RIBBON_THRESHOLD - subtotal}
                      </span>{" "}
                      more for complimentary gift ribboning &amp; card.
                    </>
                  )}
                </p>
                <div className="h-[3px] rounded-full bg-hairline overflow-hidden">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.45, ease: ATELIER_EASE }}
                    className={`h-full rounded-full ${
                      unlockedRibbon ? "bg-sage" : "bg-rose-brand"
                    }`}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-7 py-6">
              {reserved ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: ATELIER_EASE }}
                  className="h-full flex flex-col items-center justify-center text-center py-8"
                >
                  <div className="w-12 h-12 rounded-full border border-sage text-sage flex items-center justify-center mb-5">
                    <Check className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display font-semibold text-3xl text-ink">
                    Box Reserved
                  </h3>
                  <p className="mt-3 text-sm text-cocoa font-normal max-w-xs leading-relaxed">
                    Your selection of{" "}
                    <span className="text-ink font-semibold tabular-nums">
                      ₹{subtotal}
                    </span>{" "}
                    has been noted
                    {giftNote ? " with your handwritten card message" : ""}.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-8 h-11 px-7 rounded-[10px] bg-ink text-ivory text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </motion.div>
              ) : entries.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="relative w-20 h-20 mb-5 opacity-90">
                    <Image
                      src="/images/logo-main.png"
                      alt="The Bake & Beans logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="font-display italic font-semibold text-2xl text-ink">
                    Your box is empty
                  </h3>
                  <p className="mt-2 text-xs text-cocoa font-normal max-w-[230px] leading-relaxed">
                    Select homemade cheesecakes, cocoa cakes, croissants, or cookies from our menu.
                  </p>
                  <Link
                    href="/cakes"
                    onClick={onClose}
                    className="mt-7 h-11 px-6 rounded-[10px] inline-flex items-center border border-ink text-ink hover:bg-ink hover:text-ivory text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors"
                  >
                    Explore All Cakes
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-hairline">
                  <AnimatePresence initial={false}>
                    {entries.map((entry) => (
                      <motion.div
                        key={entry.key}
                        layout
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16, height: 0 }}
                        transition={{ duration: 0.28, ease: ATELIER_EASE }}
                        className="py-5 first:pt-0 flex gap-4"
                      >
                        <Link
                          href={`/cakes/${entry.item.slug}`}
                          onClick={onClose}
                          className="relative w-20 h-20 shrink-0 rounded-[10px] bg-parchment border border-hairline overflow-hidden"
                        >
                          <Image
                            src={entry.item.image}
                            alt={entry.item.name}
                            fill
                            className="object-cover"
                          />
                        </Link>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/cakes/${entry.item.slug}`}
                                onClick={onClose}
                                className="font-display font-semibold text-[18px] leading-tight text-ink hover:text-rose-brand truncate"
                              >
                                {entry.item.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => onRemove(entry.key)}
                                className="text-muted hover:text-ink transition-colors cursor-pointer shrink-0"
                                aria-label={`Remove ${entry.item.name}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                              </button>
                            </div>
                            <p className="text-[11px] text-cocoa font-medium mt-0.5">
                              {entry.variantLabel}
                              {entry.eggless && (
                                <span className="ml-1.5 text-sage font-semibold">
                                  · Eggless
                                </span>
                              )}
                            </p>
                            {entry.cakeMessage && (
                              <p className="text-[11px] italic text-muted mt-0.5 truncate">
                                &ldquo;{entry.cakeMessage}&rdquo;
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center rounded-[8px] border border-hairline overflow-hidden">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(entry.key, -1)}
                                className="w-7 h-7 flex items-center justify-center hover:bg-parchment transition-colors cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" strokeWidth={1.6} />
                              </button>
                              <span className="w-8 text-center text-xs font-semibold tabular-nums">
                                {entry.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(entry.key, 1)}
                                className="w-7 h-7 flex items-center justify-center hover:bg-parchment transition-colors cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" strokeWidth={1.6} />
                              </button>
                            </div>
                            <span className="font-display font-semibold text-lg text-ink tabular-nums">
                              ₹{entry.unitPrice * entry.quantity}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  <label className="block pt-6">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted block mb-2">
                      Handwritten Card Note (Optional)
                    </span>
                    <textarea
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Write a personal note for the box..."
                      className="w-full bg-transparent border-b border-hairline focus:border-ink pb-2 text-xs text-ink placeholder:text-muted/70 focus:outline-none resize-none"
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Footer */}
            {!reserved && entries.length > 0 && (
              <div className="px-6 sm:px-7 py-5 border-t border-hairline bg-parchment/40 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cocoa">
                    Estimated Subtotal
                  </span>
                  <span className="font-display font-semibold text-3xl text-ink tabular-nums">
                    ₹{subtotal}
                  </span>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setReserved(true)}
                  className="w-full h-[50px] rounded-[10px] bg-ink hover:bg-rose-brand text-ivory text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Reserve Bakery Box
                </motion.button>
                <p className="text-center text-[11px] text-muted font-normal">
                  Confirmed directly for pickup or local delivery
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
