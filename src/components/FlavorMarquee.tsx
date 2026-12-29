"use client";

import React from "react";

const NOTES = [
  "Homemade Cheesecakes",
  "Strawberry Glaze Cheesecake",
  "Dark Cocoa Fudge Cake",
  "Golden Butter Croissants",
  "Sea Salt Chunk Cookies",
  "Zero Premixes · Real Butter",
  "Eggless Options Available",
  "Handcrafted by Ranjana Tudu",
];

export function FlavorMarquee() {
  const loop = [...NOTES, ...NOTES];

  return (
    <div
      className="border-y border-hairline bg-parchment/70 py-3.5 overflow-hidden select-none"
      aria-label="Daily homemade bakery highlights"
    >
      <div className="animate-atelier-marquee flex items-center gap-10">
        {loop.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-10 shrink-0">
            <span className="font-display italic text-[17px] tracking-[0.01em] text-cocoa whitespace-nowrap">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-rose-brand shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
