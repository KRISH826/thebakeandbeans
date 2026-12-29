"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const markX = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-espresso text-ivory border-t border-hairline-dark overflow-hidden"
    >
      <div className="atelier-container relative z-10 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-hairline-dark">
          {/* Brand + Newsletter */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-14 h-14 rounded-[12px] bg-ivory p-1 shrink-0">
                <Image
                  src="/images/logo-by-ranjana.png"
                  alt="The Bake & Beans By Ranjana Tudu"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="font-display text-2xl text-ivory leading-none">
                  The Bake &amp; Beans
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-rose-soft mt-1.5">
                  By Ranjana Tudu
                </p>
              </div>
            </div>

            <p className="text-sm text-ivory/82 font-normal leading-relaxed max-w-sm">
              A homemade bakery crafting small-batch strawberry cheesecakes, dark cocoa fudge cakes, flaky butter croissants, sea-salt cookies, and giftable bakery boxes made fresh to order.
            </p>

            <form onSubmit={handleSubscribe} className="mt-8 max-w-xs">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/75 mb-3">
                Weekend Bake Dispatches
              </p>
              {subscribed ? (
                <p className="inline-flex items-center gap-2 text-xs text-rose-soft">
                  <Check className="w-3.5 h-3.5" strokeWidth={2} />
                  Added to the morning dispatch.
                </p>
              ) : (
                <div className="flex items-center border-b border-ivory/25 focus-within:border-rose-soft pb-2 transition-colors">
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 bg-transparent text-sm text-ivory placeholder:text-ivory/50 focus:outline-none min-w-0"
                    aria-label="Email for weekend menu dispatches"
                  />
                  <button
                    type="submit"
                    className="text-ivory/75 hover:text-rose-soft transition-colors cursor-pointer pl-3"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Index */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory/72 mb-5">
              Index
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75 font-normal">
              <li>
                <a href="#bakes" className="hover:text-rose-soft transition-colors">
                  Signature Bakes
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-rose-soft transition-colors">
                  Daily Bakery Menu
                </a>
              </li>
              <li>
                <a href="#atelier" className="hover:text-rose-soft transition-colors">
                  Our Kitchen
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-rose-soft transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#commissions" className="hover:text-rose-soft transition-colors">
                  Custom Cake Orders
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Contact */}
          <div className="md:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory/72 mb-5">
              Hours &amp; Pickup
            </h3>
            <div className="space-y-3 text-sm text-ivory/75 font-normal leading-relaxed">
              <p>
                Tuesday – Sunday
                <br />
                9:00 AM – 8:00 PM
              </p>
              <p className="text-ivory/72 text-xs">
                Mondays reserved for kitchen prep &amp; fresh sourcing
              </p>
              <p className="pt-2">
                <a
                  href="#commissions"
                  className="text-xs uppercase tracking-[0.16em] text-rose-soft hover:text-ivory border-b border-rose-soft/40 pb-0.5 transition-colors"
                >
                  @thebakeandbeans
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Monumental Scroll-Drifting Wordmark */}
        <div className="pt-10 pb-6 text-center select-none pointer-events-none overflow-hidden">
          <motion.p
            style={{ x: markX }}
            className="font-display italic text-[10vw] sm:text-[8.5vw] lg:text-[98px] leading-none tracking-[-0.03em] text-ivory/[0.09] whitespace-nowrap will-change-transform"
          >
            The Bake &amp; Beans
          </motion.p>
        </div>

        {/* Copyright Row */}
        <div className="pt-4 border-t border-hairline-dark flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-ivory/72">
          <p>© 2026 The Bake &amp; Beans by Ranjana Tudu.</p>
          <p className="font-display italic text-[14px] text-ivory/78">
            Homemade with real butter, whole berries &amp; zero premixes.
          </p>
        </div>
      </div>
    </footer>
  );
}
