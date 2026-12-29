"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { ATELIER_EASE } from "./AtelierMotion";
import { ShinyText, WordRotate } from "./TextAnimations";
import {
  StrawberrySvg,
  CupcakeSvg,
  SparkleFlourSvg,
} from "./BakeryIllustrations";

gsap.registerPlugin(ScrollTrigger);

interface HeroSlide {
  id: string;
  index: string;
  tabLabel: string;
  eyebrow: string;
  headlineTop: string;
  headlineItalic: string;
  headlineTail: string;
  description?: string;
  useRotateWord?: boolean;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  menuId: string;
  plateLabel: string;
  plateName: string;
  price: string;
  image: string;
  alt: string;
  glowColor: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "cheesecake",
    index: "01",
    tabLabel: "Strawberry Glaze",
    eyebrow: "Small-Batch Homemade Bakery",
    headlineTop: "Homemade cakes.",
    headlineItalic: "Baked from",
    headlineTail: "scratch.",
    useRotateWord: true,
    primaryLabel: "Explore the Menu",
    primaryHref: "#menu",
    secondaryLabel: "Add Signature Slice — ₹340",
    menuId: "strawberry-glaze-cheesecake",
    plateLabel: "Plate 01",
    plateName: "Strawberry Glaze Cheesecake",
    price: "₹340",
    image: "/images/hero-cheesecake.jpg",
    alt: "Homemade strawberry glaze cheesecake slice on a powder-blue porcelain plate",
    glowColor: "rgba(247, 223, 230, 0.72)",
  },
  {
    id: "mocha-fudge",
    index: "02",
    tabLabel: "Mocha Fudge",
    eyebrow: "Celebration Centerpiece",
    headlineTop: "Dark cocoa layers.",
    headlineItalic: "Velvet fudge",
    headlineTail: "finish.",
    description:
      "Three rich homemade chocolate sponge tiers layered with silky fudge ganache, finished fresh with a ripe berry crown and eggless option.",
    primaryLabel: "Order Custom Cake",
    primaryHref: "#commissions",
    secondaryLabel: "Add Fudge Slice — ₹360",
    menuId: "mocha-cocoa-fudge-cake",
    plateLabel: "Plate 02",
    plateName: "Mocha Cocoa Fudge Cake",
    price: "₹360",
    image: "/images/espresso-fudge-cake.jpg",
    alt: "Homemade dark cocoa mocha fudge layer cake slice topped with a fresh strawberry",
    glowColor: "rgba(235, 214, 198, 0.78)",
  },
  {
    id: "croissants",
    index: "03",
    tabLabel: "Butter Croissants",
    eyebrow: "72-Hour Cold Fermentation",
    headlineTop: "Flaky morning bakes.",
    headlineItalic: "Cultured butter",
    headlineTail: "craft.",
    description:
      "Hand-laminated over three unhurried days for crisp golden ribbons and a honeycomb interior baked fresh every morning.",
    primaryLabel: "Browse Morning Bakes",
    primaryHref: "#menu",
    secondaryLabel: "Add Croissant Pair — ₹180",
    menuId: "brown-butter-croissant",
    plateLabel: "Plate 03",
    plateName: "Golden Butter Croissants",
    price: "₹180",
    image: "/images/menu-croissants.jpg",
    alt: "Two golden flaky homemade butter croissants on a speckled ceramic plate",
    glowColor: "rgba(255, 236, 194, 0.78)",
  },
  {
    id: "gift-box",
    index: "04",
    tabLabel: "Bakery Box",
    eyebrow: "Wrapped For Gifting",
    headlineTop: "Sweet table boxes.",
    headlineItalic: "Tied in blush",
    headlineTail: "twine.",
    description:
      "Our curated homemade assortment pairing strawberry cheesecake, cocoa fudge cake, butter croissants, cookies, and a handwritten card.",
    primaryLabel: "Customize Gift Box",
    primaryHref: "#commissions",
    secondaryLabel: "Add Bakery Box — ₹980",
    menuId: "ranjana-signature-box",
    plateLabel: "Plate 04",
    plateName: "The Signature Bakery Box",
    price: "₹980",
    image: "/images/menu-gift-box.jpg",
    alt: "Kraft homemade bakery gift box tied neatly with blush cotton twine",
    glowColor: "rgba(247, 223, 230, 0.76)",
  },
];

const AUTOPLAY_MS = 5600;

interface HeroSectionProps {
  onAddById: (menuId: string) => void;
}

export function HeroSection({ onAddById }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  const current = HERO_SLIDES[activeIndex];

  const goToSlide = useCallback((nextIdx: number) => {
    setSlide(([prev]) => {
      const normalized = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (normalized === prev) return [prev, 1];
      return [normalized, normalized > prev ? 1 : -1];
    });
  }, []);

  const stepSlide = useCallback((delta: number) => {
    setSlide(([prev]) => [
      (prev + delta + HERO_SLIDES.length) % HERO_SLIDES.length,
      delta >= 0 ? 1 : -1,
    ]);
  }, []);

  // Auto-advance timer (pauses cleanly when hovered/paused)
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => stepSlide(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, activeIndex, stepSlide]);

  // GSAP ScrollTrigger continuous 60fps scroll parallax
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(".hero-parallax-media", {
        yPercent: 12,
        scale: 1.09,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-parallax-copy", {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-parallax-svg-a", {
        y: -44,
        rotate: -20,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-parallax-svg-b", {
        y: 38,
        rotate: 16,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  // Keyboard arrow navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") stepSlide(1);
    else if (e.key === "ArrowLeft") stepSlide(-1);
  };

  // Touch swipe support for mobile/tablet
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 48) {
      stepSlide(deltaX < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Featured homemade bakery banner"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative pt-[72px] bg-ivory overflow-hidden outline-none"
    >
      {/* Dynamic tinted radial halo matched smoothly to each slide */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: current.glowColor }}
        transition={{ duration: 0.9, ease: ATELIER_EASE }}
        className="pointer-events-none absolute -top-24 right-[-6%] w-[560px] h-[560px] rounded-full opacity-65 blur-[120px]"
      />

      {/* Subtle Bakery Margin SVGs (3 in Hero, scrubbed with GSAP parallax) */}
      <div aria-hidden="true" className="hidden lg:block pointer-events-none select-none">
        <div className="hero-parallax-svg-a absolute top-[116px] left-[2.2%] xl:left-[3.4%]">
          <StrawberrySvg className="w-12 h-14 -rotate-12 opacity-85" />
        </div>
        <div className="hero-parallax-svg-b absolute top-[104px] right-[1.8%] xl:right-[3%]">
          <CupcakeSvg className="w-16 h-16 rotate-6 opacity-80" />
        </div>
        <div className="hero-parallax-svg-a absolute bottom-[102px] right-[1.5%] xl:right-[2.8%]">
          <SparkleFlourSvg className="w-14 h-14 opacity-75" />
        </div>
      </div>

      <div className="atelier-container relative z-10">
        {/* Main 12-Column Responsive Banner Slide Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center py-8 sm:py-12 lg:py-14">
          {/* LEFT: Copy & CTAs (with GSAP counter-parallax) */}
          <div className="hero-parallax-copy lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 26, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: direction * -22, filter: "blur(6px)" }}
                transition={{ duration: 0.52, ease: ATELIER_EASE }}
              >
                <div className="flex items-center gap-3 mb-5 sm:mb-6">
                  <span className="inline-block w-9 h-[1.5px] bg-rose-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                    <ShinyText variant="ink">{current.eyebrow}</ShinyText>
                  </span>
                </div>

                <h1 className="font-display font-semibold text-[40px] sm:text-[54px] lg:text-[62px] xl:text-[68px] leading-[1.01] tracking-[-0.025em] text-ink min-h-[2.08em]">
                  <span className="block">{current.headlineTop}</span>
                  <span className="block">
                    <span className="italic font-medium text-rose-brand">
                      {current.headlineItalic}
                    </span>{" "}
                    {current.headlineTail}
                  </span>
                </h1>

                <p className="mt-5 sm:mt-6 text-[15px] sm:text-base text-cocoa leading-[1.75] max-w-[465px] font-normal min-h-[3.55em]">
                  {current.useRotateWord ? (
                    <>
                      Freshly baked{" "}
                      <WordRotate
                        words={[
                          "strawberry cheesecakes",
                          "dark cocoa fudge cakes",
                          "golden butter croissants",
                          "sea-salt chunk cookies",
                        ]}
                        intervalMs={2100}
                        className="font-semibold text-rose-brand"
                      />{" "}
                      crafted from scratch in our home kitchen by{" "}
                      <span className="text-ink font-semibold">Ranjana Tudu</span>.
                    </>
                  ) : (
                    current.description
                  )}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
                  <motion.a
                    href={current.primaryHref}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group inline-flex items-center justify-center gap-3 h-[48px] sm:h-[50px] px-6 sm:px-7 rounded-[10px] bg-ink hover:bg-espresso text-ivory text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap shadow-[0_14px_30px_-14px_rgba(26,17,14,0.45)] transition-colors"
                  >
                    {current.primaryLabel}
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.8}
                    />
                  </motion.a>

                  <button
                    type="button"
                    onClick={() => onAddById(current.menuId)}
                    className="relative py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:text-rose-brand whitespace-nowrap border-b border-ink/30 hover:border-rose-brand transition-colors cursor-pointer"
                  >
                    {current.secondaryLabel}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Consistent Homemade Bakery Pillars */}
            <div className="mt-10 sm:mt-12 pt-5 border-t border-hairline grid grid-cols-3 gap-3 sm:gap-4 max-w-[490px]">
              {[
                { num: "01", label: "No cake premixes" },
                { num: "02", label: "Whole fruit glazes" },
                { num: "03", label: "Eggless available" },
              ].map((stat) => (
                <div key={stat.num}>
                  <p className="font-display italic font-semibold text-lg sm:text-xl text-ink leading-none">
                    {stat.num}
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] text-muted mt-1.5 whitespace-nowrap">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: GSAP Scroll-Parallax Banner Frame + Ken Burns Active Image */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative w-full max-w-[520px] mx-auto lg:ml-auto lg:mr-0">
              <div className="relative aspect-[4/3.6] sm:aspect-[4/3.9] lg:aspect-[4/4.05] overflow-hidden rounded-[18px] bg-parchment border border-hairline shadow-[0_28px_60px_-30px_rgba(26,17,14,0.3)]">
                {/* GSAP ScrollTrigger target wrapper */}
                <div className="hero-parallax-media absolute inset-0 will-change-transform">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={current.id}
                      custom={direction}
                      initial={{
                        opacity: 0.25,
                        scale: 1.07,
                        x: direction * 28,
                      }}
                      animate={{ opacity: 1, scale: 1.0, x: 0 }}
                      exit={{
                        opacity: 0,
                        scale: 1.03,
                        x: direction * -28,
                      }}
                      transition={{ duration: 0.68, ease: ATELIER_EASE }}
                      className="absolute inset-0"
                    >
                      {/* Gentle Ken Burns live motion while slide is active */}
                      <motion.div
                        key={`kb-${current.id}`}
                        initial={{ scale: 1 }}
                        animate={{ scale: paused ? 1.02 : 1.055 }}
                        transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={current.image}
                          alt={current.alt}
                          fill
                          priority
                          className="object-cover object-center"
                        />
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Slide counter badge top-right inside frame */}
                <div className="pointer-events-none absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-ivory/95 backdrop-blur-xs border border-hairline/80 text-[11px] font-bold tracking-[0.14em] text-ink tabular-nums shadow-xs">
                  {current.index} / 0{HERO_SLIDES.length}
                </div>

                {/* Subtle bottom gradient for crisp control contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-espresso/30 to-transparent"
                />

                {/* Sleek bottom-left frosted capsule progress dots (Apple-style) */}
                <div
                  role="tablist"
                  aria-label="Choose featured bakery banner slide"
                  className="absolute bottom-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-ivory/94 backdrop-blur-md border border-hairline/85 px-3 py-2 shadow-sm"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Go to slide ${slide.index}: ${slide.tabLabel}`}
                        onClick={() => goToSlide(idx)}
                        className="relative flex items-center cursor-pointer py-0.5 focus:outline-none"
                      >
                        {isActive ? (
                          <span className="relative block w-9 h-1.5 rounded-full bg-hairline overflow-hidden">
                            <motion.span
                              key={`dot-${slide.id}-${paused ? "p" : "r"}`}
                              initial={{ width: paused ? "100%" : "0%" }}
                              animate={{ width: "100%" }}
                              transition={{
                                duration: paused ? 0 : AUTOPLAY_MS / 1000,
                                ease: "linear",
                              }}
                              className="absolute inset-y-0 left-0 rounded-full bg-rose-brand"
                            />
                          </span>
                        ) : (
                          <span className="block w-1.5 h-1.5 rounded-full bg-ink/30 hover:bg-rose-brand/70 transition-colors" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Sleek bottom-right controls: Pause/Play + Prev/Next */}
                <div className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
                    className="w-8 h-8 rounded-full bg-ivory/94 hover:bg-espresso text-ink hover:text-ivory border border-hairline/85 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    {paused ? (
                      <Play className="w-3 h-3 ml-0.5" strokeWidth={2.2} />
                    ) : (
                      <Pause className="w-3 h-3" strokeWidth={2.2} />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    aria-label="Previous slide"
                    className="w-8 h-8 rounded-full bg-ivory/94 hover:bg-espresso text-ink hover:text-ivory border border-hairline/85 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    aria-label="Next slide"
                    className="w-8 h-8 rounded-full bg-ivory/94 hover:bg-espresso text-ink hover:text-ivory border border-hairline/85 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>
              </div>

              {/* Caption Plate Below */}
              <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-hairline pb-2.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.28, ease: ATELIER_EASE }}
                    className="flex items-baseline gap-3 min-w-0"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted shrink-0">
                      {current.plateLabel}
                    </span>
                    <span className="font-display italic font-medium text-[17px] text-ink truncate">
                      {current.plateName}
                    </span>
                  </motion.div>
                </AnimatePresence>
                <span className="text-xs font-semibold tracking-[0.04em] text-cocoa shrink-0 tabular-nums">
                  {current.price}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
