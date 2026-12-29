"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ReadingProgressLine } from "./AtelierMotion";
import { AtelierLoader } from "./AtelierLoader";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { FlavorMarquee } from "./FlavorMarquee";
import { PairingExplorer } from "./PairingExplorer";
import { MenuShowcase } from "./MenuShowcase";
import { CraftStory } from "./CraftStory";
import { TestimonialsBand } from "./TestimonialsBand";
import { BakeryFaq } from "./BakeryFaq";
import { CelebrationOrders } from "./CelebrationOrders";
import { Footer } from "./Footer";
import { useCart } from "./CartContext";

export function LandingPageClient() {
  const { addItem, addById } = useCart();

  return (
    <MotionConfig reducedMotion="user">
      <AtelierLoader />
      <Navbar />
      <ReadingProgressLine />

      <main>
        <HeroSection onAddById={addById} />
        <FlavorMarquee />
        <PairingExplorer onAddById={addById} />
        <MenuShowcase onAddItem={addItem} />
        <CraftStory />
        <TestimonialsBand />
        <BakeryFaq />
        <CelebrationOrders />
      </main>

      <Footer />
    </MotionConfig>
  );
}
