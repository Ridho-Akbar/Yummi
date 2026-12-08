"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  wrapperClassName?: string;
}

export function Checkbox({
  className,
  wrapperClassName,
  ...props
}: CheckboxProps) {
  return (
    <span
      className={cn(
        "relative inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center",
        wrapperClassName
      )}
    >
      <input
        type="checkbox"
        {...props}
        className={cn("peer sr-only", className)}
      />
      <span
        aria-hidden="true"
        className={cn(
          "flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border border-border-subtle bg-surface text-white transition-all duration-150",
          "peer-hover:border-yumm-pink/70",
          "peer-checked:border-yumm-pink peer-checked:bg-yumm-pink",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-yumm-pink/30 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface",
          "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
          "[&_svg]:scale-75 [&_svg]:opacity-0 [&_svg]:transition-all [&_svg]:duration-150",
          "peer-checked:[&_svg]:scale-100 peer-checked:[&_svg]:opacity-100"
        )}
      >
        <Check size={12} strokeWidth={3.2} />
      </span>
    </span>
  );
}
