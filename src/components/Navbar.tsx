"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ATELIER_EASE } from "./AtelierMotion";
import { useCart } from "./CartContext";

interface NavbarProps {
  bagCount?: number;
  onOpenBag?: () => void;
}

const NAV_LINKS = [
  { label: "All Cakes", href: "/cakes" },
  { label: "Signature Bakes", href: "/#bakes" },
  { label: "Our Kitchen", href: "/#atelier" },
  { label: "Custom Orders", href: "/#commissions" },
];

export function Navbar({ bagCount: propCount, onOpenBag: propOpen }: NavbarProps) {
  const cart = useCart();
  const bagCount = propCount ?? cart.bagCount;
  const onOpenBag = propOpen ?? cart.openDrawer;

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-hairline shadow-[0_8px_30px_-24px_rgba(26,17,14,0.28)]"
          : "bg-ivory/82 backdrop-blur-xs border-b border-hairline/70"
      }`}
    >
      <div className="atelier-container h-[72px] flex items-center justify-between gap-4 sm:gap-6">
        {/* Brand Identity */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          aria-label="The Bake & Beans Home"
        >
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-3">
            <Image
              src="/images/logo-main.png"
              alt="The Bake & Beans logo"
              fill
              priority
              className="object-contain"
            />
          </div>
          <div className="leading-none">
            <span className="block font-display font-semibold text-[18px] sm:text-[21px] tracking-[-0.01em] text-ink">
              The Bake &amp; Beans
            </span>
            <span className="block text-[9px] sm:text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted mt-1">
              By Ranjana Tudu
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-1.5 text-[11.5px] font-medium uppercase tracking-[0.16em] text-cocoa hover:text-ink transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-rose-brand hover:after:w-full after:transition-all after:duration-300 after:ease-out whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            key={bagCount}
            initial={bagCount > 0 ? { scale: 0.94 } : false}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 h-10 px-3 sm:px-4 rounded-[10px] border border-ink/18 hover:border-ink bg-ivory hover:bg-ink text-ink hover:text-ivory text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            aria-label={`Open bakery box with ${bagCount} items`}
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
            <span className="hidden sm:inline whitespace-nowrap">Bakery Box</span>
            <span
              className={`tabular-nums text-[11px] font-semibold ${
                bagCount > 0 ? "text-rose-brand" : "opacity-75"
              }`}
            >
              ({bagCount})
            </span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-ink/15 text-ink cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" strokeWidth={1.6} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: ATELIER_EASE }}
            className="md:hidden overflow-hidden bg-ivory border-t border-hairline"
          >
            <div className="atelier-container py-4 flex flex-col divide-y divide-hairline/70">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ink hover:text-rose-brand transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
