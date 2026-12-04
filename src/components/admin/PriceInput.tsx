"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface PriceInputProps {
  name: string;
  defaultValue?: number;
  error?: string;
  hint?: string;
}

export function PriceInput({
  name,
  defaultValue,
  error,
  hint,
}: PriceInputProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [value, setValue] = useState(
    defaultValue !== undefined && defaultValue > 0 ? String(defaultValue) : ""
  );

  function handleBlur() {
    const digits = value.replace(/\D/g, "");
    if (!digits) {
      setValue("");
      return;
    }

    const num = Number(digits);
    if (!Number.isFinite(num) || num <= 0) {
      setValue("");
      return;
    }

    const final = num < 1000 ? num * 1000 : num;
    setValue(String(final));
  }

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={name}
        className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
      >
        {isEn ? "Price (Rp)" : "Harga (Rp)"}
      </label>
      <input
        id={name}
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleBlur}
        placeholder={
          isEn
            ? "Type 150 for Rp150,000, or 150000"
            : "Ketik 150 untuk Rp150.000, atau 150000"
        }
        className={cn(
          "w-full rounded-yumm border border-border-subtle bg-surface px-4 py-2.5",
          "font-body text-sm text-ink placeholder:text-ink-muted/50",
          "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
          error && "border-yumm-coral"
        )}
      />
      <input type="hidden" name={name} value={value.replace(/\D/g, "")} />
      {hint && !error && <p className="text-xs text-ink-muted">{hint}</p>}
      {error && <p className="text-xs text-yumm-coral">{error}</p>}
    </div>
  );
}
