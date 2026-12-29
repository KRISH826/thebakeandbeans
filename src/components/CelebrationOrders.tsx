"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format, startOfToday, addDays } from "date-fns";
import { ArrowRight, CalendarDays, Check, X } from "lucide-react";
import { ATELIER_EASE, EditorialReveal } from "./AtelierMotion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar } from "./ui/calendar";
import { cn } from "@/lib/utils";
import { StrawberryCakeSliceSvg, CupcakeSvg } from "./BakeryIllustrations";

const OCCASION_OPTIONS = [
  "Birthday Cake",
  "Anniversary Celebration",
  "Weekend Bakery Box",
  "Family Tea & Dessert Table",
  "Gift Hamper",
];

const FLAVOR_OPTIONS = [
  "Strawberry Glaze Cheesecake",
  "Mocha Cocoa Fudge Cake",
  "Vanilla & Fresh Berry Sponge",
  "Signature Mixed Bakery Box",
  "Golden Butter Croissants Box",
];

export function CelebrationOrders() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [occasion, setOccasion] = useState(OCCASION_OPTIONS[0]);
  const [flavor, setFlavor] = useState(FLAVOR_OPTIONS[0]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [earliestDate, setEarliestDate] = useState<Date | undefined>(undefined);

  useEffect(() => {
    setEarliestDate(addDays(startOfToday(), 2));
  }, []);

  const formattedDate = selectedDate
    ? format(selectedDate, "EEE, dd MMM yyyy")
    : "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="commissions"
      className="relative bg-espresso text-ivory border-t border-rose-brand/40 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-rose-brand/[0.06] blur-[120px]"
      />

      {/* Subtle Dark-Theme Bakery Margin SVGs (2 in Commissions) */}
      <div aria-hidden="true" className="hidden lg:block pointer-events-none select-none">
        <StrawberryCakeSliceSvg tone="dark" className="svg-float-a absolute top-8 right-[0.8%] xl:right-[1.8%] w-20 h-20 rotate-6 opacity-45" />
        <CupcakeSvg tone="dark" className="svg-float-b absolute bottom-14 left-[1.8%] xl:left-[3%] w-18 h-18 -rotate-6 opacity-40" />
      </div>

      <div className="atelier-container relative z-10 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-14 items-start">
          {/* LEFT: Commission Editorial */}
          <EditorialReveal className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block w-7 h-[1px] bg-rose-soft" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-rose-soft">
                Bespoke Commissions
              </span>
            </div>

            <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[52px] leading-[1.03] tracking-[-0.02em] text-ivory">
              Planning something{" "}
              <span className="italic font-normal text-rose-soft">
                memorable?
              </span>
            </h2>

            <p className="mt-6 text-[15px] text-ivory/88 font-normal leading-[1.8]">
              For birthdays, anniversaries, family tea tables, and heartfelt gifting, Ranjana accepts homemade custom bake orders with 48 hours&apos; notice. Every cake arrives chilled, ribboned, and finished by hand.
            </p>

            <div className="mt-10 border-t border-hairline-dark divide-y divide-hairline-dark">
              {[
                {
                  num: "01",
                  title: "Whole Homemade Cakes",
                  desc: "6-inch, 8-inch & tiered cheesecakes or dark cocoa fudge layer cakes.",
                },
                {
                  num: "02",
                  title: "Curated Bakery Gift Boxes",
                  desc: "Assorted boxes of 6, 12, or 24 homemade bakes tied with blush cotton twine.",
                },
                {
                  num: "03",
                  title: "Eggless & Custom Finishes",
                  desc: "Fresh berry crowns, balanced sweetness, and handwritten note cards.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: ATELIER_EASE }}
                  className="py-5 grid grid-cols-12 gap-3 items-baseline"
                >
                  <span className="col-span-2 font-display italic text-lg text-rose-soft">
                    {item.num}
                  </span>
                  <div className="col-span-10">
                    <h3 className="font-display text-[20px] text-ivory leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-ivory/82 font-normal mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </EditorialReveal>

          {/* RIGHT: Architectural Inquiry Panel with shadcn Select & Calendar */}
          <EditorialReveal delay={0.12} className="lg:col-span-7 lg:pl-6">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: ATELIER_EASE }}
                  className="py-16 rounded-[18px] bg-ivory/[0.04] border border-hairline-dark px-8 sm:px-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.1 }}
                    className="w-12 h-12 rounded-full border border-rose-soft/60 text-rose-soft mx-auto flex items-center justify-center mb-6"
                  >
                    <Check className="w-5 h-5" strokeWidth={1.8} />
                  </motion.div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-soft mb-2">
                    Inquiry Received
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl text-ivory">
                    Thank you, <span className="italic">{name}.</span>
                  </h3>
                  <p className="mt-4 text-sm text-ivory/88 font-normal max-w-md mx-auto leading-relaxed">
                    Ranjana will reach out at{" "}
                    <span className="text-ivory font-medium">{contact}</span> to confirm finishes and pickup details for your{" "}
                    <span className="text-ivory font-medium">{flavor}</span>
                    {formattedDate ? ` (${formattedDate})` : ""}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setContact("");
                      setSelectedDate(undefined);
                      setNotes("");
                    }}
                    className="mt-9 inline-flex items-center gap-2 h-11 px-7 rounded-[10px] border border-ivory/30 hover:border-ivory text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 rounded-[18px] bg-ivory/[0.035] border border-hairline-dark p-7 sm:p-11"
                >
                  <div className="border-b border-hairline-dark pb-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-soft">
                      Reserve a Bake Date
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl text-ivory mt-1">
                      Commission Inquiry
                    </h3>
                  </div>

                  {/* Name & Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/82 block mb-2">
                        Your Name *
                      </span>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Priya Sharma"
                        className="h-11 w-full rounded-[10px] border border-ivory/18 bg-ivory/[0.04] px-3.5 text-sm text-ivory placeholder:text-ivory/50 outline-none transition-all duration-200 hover:border-ivory/35 focus:border-rose-soft focus:ring-2 focus:ring-rose-soft/20"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/82 block mb-2">
                        Phone or Email *
                      </span>
                      <input
                        required
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="h-11 w-full rounded-[10px] border border-ivory/18 bg-ivory/[0.04] px-3.5 text-sm text-ivory placeholder:text-ivory/50 outline-none transition-all duration-200 hover:border-ivory/35 focus:border-rose-soft focus:ring-2 focus:ring-rose-soft/20"
                      />
                    </label>
                  </div>

                  {/* Occasion (shadcn Select) & Preferred Date (shadcn Popover + Calendar) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/82 block mb-2">
                        Occasion
                      </span>
                      <Select value={occasion} onValueChange={setOccasion}>
                        <SelectTrigger aria-label="Select occasion">
                          <SelectValue placeholder="Choose occasion" />
                        </SelectTrigger>
                        <SelectContent>
                          {OCCASION_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/82 block mb-2">
                        Preferred Date
                      </span>
                      <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                        <div className="relative">
                          <PopoverTrigger asChild>
                            <button
                              type="button"
                              className={cn(
                                "group flex h-11 w-full items-center justify-between gap-2 rounded-[10px] border border-ivory/18 bg-ivory/[0.04] pl-3.5 text-left text-sm outline-none transition-all duration-200 cursor-pointer",
                                selectedDate ? "pr-10" : "pr-3.5",
                                "hover:border-ivory/35 hover:bg-ivory/[0.07]",
                                "focus:border-rose-soft focus:ring-2 focus:ring-rose-soft/20",
                                calendarOpen && "border-rose-soft bg-ivory/[0.08]",
                                selectedDate ? "text-ivory" : "text-ivory/40"
                              )}
                              aria-label="Pick preferred bake date"
                            >
                              <span className="inline-flex items-center gap-2.5 truncate">
                                <CalendarDays
                                  className={cn(
                                    "h-4 w-4 shrink-0 transition-colors",
                                    selectedDate || calendarOpen
                                      ? "text-rose-soft"
                                      : "text-ivory/75"
                                  )}
                                  strokeWidth={1.6}
                                />
                                {formattedDate || "Select a date"}
                              </span>
                            </button>
                          </PopoverTrigger>
                          {selectedDate && (
                            <button
                              type="button"
                              aria-label="Clear selected date"
                              onClick={() => setSelectedDate(undefined)}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-ivory/75 hover:bg-ivory/12 hover:text-ivory transition-colors cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                        <PopoverContent align="start" className="w-auto p-3">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={(date) => {
                              setSelectedDate(date);
                              setCalendarOpen(false);
                            }}
                            disabled={
                              earliestDate
                                ? [{ before: earliestDate }, { dayOfWeek: [1] }]
                                : [{ dayOfWeek: [1] }]
                            }
                            defaultMonth={selectedDate ?? earliestDate}
                          />
                          <div className="mt-2 pt-2.5 border-t border-ivory/10 flex items-center justify-between px-1 text-[10.5px] text-ivory/75">
                            <span>48 hr notice · Closed Mon</span>
                            {selectedDate && (
                              <button
                                type="button"
                                onClick={() => setSelectedDate(undefined)}
                                className="text-rose-soft hover:text-ivory transition-colors cursor-pointer"
                              >
                                Clear
                              </button>
                            )}
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  {/* Base & Flavor (shadcn Select) */}
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/82 block mb-2">
                      Preferred Base &amp; Flavor
                    </span>
                    <Select value={flavor} onValueChange={setFlavor}>
                      <SelectTrigger aria-label="Select preferred base and flavor">
                        <SelectValue placeholder="Choose a cake or box" />
                      </SelectTrigger>
                      <SelectContent>
                        {FLAVOR_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Notes */}
                  <label className="block">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/82 block mb-2">
                      Dietary Preferences &amp; Notes
                    </span>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Eggless request, guest count, handwritten card message..."
                      className="w-full rounded-[10px] border border-ivory/18 bg-ivory/[0.04] px-3.5 py-3 text-sm text-ivory placeholder:text-ivory/50 outline-none resize-none transition-all duration-200 hover:border-ivory/35 focus:border-rose-soft focus:ring-2 focus:ring-rose-soft/20"
                    />
                  </label>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <motion.button
                      type="submit"
                      whileHover={{ y: -1.5 }}
                      whileTap={{ scale: 0.98 }}
                      className="group inline-flex items-center justify-center gap-3 h-[50px] px-8 rounded-[10px] bg-ivory hover:bg-rose-soft text-ink text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Send Inquiry
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={1.7}
                      />
                    </motion.button>

                    <AnimatePresence mode="wait">
                      <motion.p
                        key={formattedDate || "default"}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-[11px] text-ivory/78 font-normal"
                      >
                        {formattedDate
                          ? `Target: ${formattedDate} · Confirmed in 24 hrs`
                          : "48 hours’ notice appreciated"}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
