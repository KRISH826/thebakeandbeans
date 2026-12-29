"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { MENU_ITEMS, type MenuItem } from "@/data/menu";
import { ATELIER_EASE } from "./AtelierMotion";
import { TastingBoxDrawer } from "./TastingBoxDrawer";

export interface CartEntry {
  key: string; // unique composite: `${itemId}-${variantId}-${eggless ? 'eggless' : 'classic'}`
  item: MenuItem;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  eggless: boolean;
  cakeMessage?: string;
  quantity: number;
}

interface AddOptions {
  variantId?: string;
  eggless?: boolean;
  cakeMessage?: string;
  quantity?: number;
}

interface CartContextValue {
  entries: CartEntry[];
  bagCount: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: MenuItem, opts?: AddOptions) => void;
  addById: (menuId: string, opts?: AddOptions) => void;
  updateQty: (key: string, delta: number) => void;
  removeEntry: (key: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const addItem = useCallback(
    (item: MenuItem, opts?: AddOptions) => {
      const variant =
        item.variants.find((v) => v.id === opts?.variantId) ?? item.variants[0];
      const eggless = Boolean(opts?.eggless);
      const qtyToAdd = opts?.quantity ?? 1;
      const msg = opts?.cakeMessage?.trim() || undefined;
      const key = `${item.id}::${variant.id}::${eggless ? "eggless" : "classic"}${
        msg ? `::${msg}` : ""
      }`;

      setEntries((prev) => {
        const existing = prev.find((e) => e.key === key);
        if (existing) {
          return prev.map((e) =>
            e.key === key ? { ...e, quantity: e.quantity + qtyToAdd } : e
          );
        }
        return [
          ...prev,
          {
            key,
            item,
            variantId: variant.id,
            variantLabel: variant.label,
            unitPrice: variant.price,
            eggless,
            cakeMessage: msg,
            quantity: qtyToAdd,
          },
        ];
      });

      showToast(
        `Added ${item.name} (${variant.label}${eggless ? " · Eggless" : ""})`
      );
    },
    [showToast]
  );

  const addById = useCallback(
    (menuId: string, opts?: AddOptions) => {
      const found = MENU_ITEMS.find((m) => m.id === menuId);
      if (found) addItem(found, opts);
    },
    [addItem]
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setEntries((prev) =>
      prev
        .map((e) =>
          e.key === key ? { ...e, quantity: e.quantity + delta } : e
        )
        .filter((e) => e.quantity > 0)
    );
  }, []);

  const removeEntry = useCallback((key: string) => {
    setEntries((prev) => prev.filter((e) => e.key !== key));
  }, []);

  const clearCart = useCallback(() => setEntries([]), []);

  const bagCount = entries.reduce((sum, e) => sum + e.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        entries,
        bagCount,
        openDrawer: () => setDrawerOpen(true),
        closeDrawer: () => setDrawerOpen(false),
        addItem,
        addById,
        updateQty,
        removeEntry,
        clearCart,
      }}
    >
      {children}

      <TastingBoxDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        entries={entries}
        onUpdateQty={updateQty}
        onRemove={removeEntry}
        onClear={clearCart}
      />

      <AnimatePresence>
        {toast && !drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.28, ease: ATELIER_EASE }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] inline-flex items-center gap-2.5 rounded-[10px] bg-ink text-ivory px-4 py-3 text-xs tracking-[0.02em] border border-ivory/15 shadow-[0_18px_40px_-14px_rgba(26,17,14,0.55)]"
          >
            <Check className="w-3.5 h-3.5 text-rose-soft shrink-0" strokeWidth={2.2} />
            <span className="truncate">{toast}</span>
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setDrawerOpen(true);
              }}
              className="ml-1 shrink-0 text-[10px] font-bold uppercase tracking-[0.16em] text-rose-soft hover:text-ivory border-b border-rose-soft/50 pb-0.5 cursor-pointer"
            >
              View Box
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
