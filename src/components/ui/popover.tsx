"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cn } from "@/lib/utils";

const Popover = PopoverPrimitive.Root;
const PopoverTrigger = PopoverPrimitive.Trigger;
const PopoverAnchor = PopoverPrimitive.Anchor;

const PopoverContent = React.forwardRef<
  React.ComponentRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "start", sideOffset = 8, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "z-50 w-auto rounded-[14px] border border-ivory/14 bg-[#261B17]/98 p-3 text-ivory shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65)] backdrop-blur-md outline-none",
        "origin-[var(--radix-popover-content-transform-origin)] transition-[opacity,transform] duration-200 ease-out",
        "data-[state=open]:animate-[popover-in_200ms_cubic-bezier(0.22,1,0.36,1)] data-[state=closed]:animate-[popover-out_140ms_ease-in]",
        className
      )}
      {...props}
    />
  </PopoverPrimitive.Portal>
));
PopoverContent.displayName = PopoverPrimitive.Content.displayName;

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor };
