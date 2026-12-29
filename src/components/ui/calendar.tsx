"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-1.5 select-none", className)}
      classNames={{
        months: "relative flex flex-col gap-4",
        month: "flex flex-col gap-3",
        month_caption: "pointer-events-none relative z-0 flex h-9 items-center justify-center px-10",
        caption_label: "font-display text-[19px] font-medium tracking-[0.01em] text-ivory",
        nav: "absolute inset-x-0 top-0 z-20 flex h-9 items-center justify-between pointer-events-none",
        button_previous:
          "pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-ivory/16 bg-ivory/[0.04] text-rose-soft hover:border-rose-soft/70 hover:bg-rose-soft/16 hover:text-ivory transition-colors cursor-pointer",
        button_next:
          "pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-ivory/16 bg-ivory/[0.04] text-rose-soft hover:border-rose-soft/70 hover:bg-rose-soft/16 hover:text-ivory transition-colors cursor-pointer",
        month_grid: "w-full border-collapse",
        weekdays: "grid grid-cols-7 mb-1",
        weekday:
          "flex h-8 w-9 items-center justify-center text-[10px] font-semibold uppercase tracking-[0.12em] text-ivory/72",
        weeks: "flex flex-col gap-1",
        week: "grid grid-cols-7",
        day: "relative flex h-9 w-9 items-center justify-center p-0 text-center text-sm",
        day_button:
          "inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-[13px] font-normal text-ivory/85 transition-all duration-150 hover:bg-ivory/12 hover:text-ivory cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-soft/50",
        selected:
          "[&>button]:bg-rose-soft [&>button]:text-ink [&>button]:font-semibold [&>button]:hover:bg-rose-brand [&>button]:hover:text-ivory [&>button]:shadow-sm",
        today:
          "[&>button]:ring-1 [&>button]:ring-rose-soft/60 [&>button]:text-rose-soft",
        outside: "[&>button]:text-ivory/25 [&>button]:hover:text-ivory/82",
        disabled:
          "[&>button]:text-ivory/20 [&>button]:cursor-not-allowed [&>button]:hover:bg-transparent [&>button]:line-through [&>button]:decoration-ivory/15",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeft className="h-4 w-4" strokeWidth={1.7} />
          ) : (
            <ChevronRight className="h-4 w-4" strokeWidth={1.7} />
          ),
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
