"use client";

import { Languages } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/types";

interface ContentLangTabsProps {
  value: Locale;
  onChange: (lang: Locale) => void;
  uiLocale?: Locale;
  idLabel?: string;
  enLabel?: string;
}

export function ContentLangTabs({
  value,
  onChange,
  uiLocale = "id",
  idLabel,
  enLabel,
}: ContentLangTabsProps) {
  const isUiId = uiLocale === "id";

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-subtle bg-surface px-3 py-2">
      <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-ink-muted">
        <Languages size={14} className="text-yumm-accent" />
        {isUiId ? "Bahasa Konten:" : "Content Language:"}
      </span>
      <div
        role="tablist"
        aria-label={isUiId ? "Pilih bahasa konten" : "Choose content language"}
        className="inline-flex rounded-lg border border-border-subtle bg-surface-elevated p-0.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={value === "id"}
          onClick={() => onChange("id")}
          className={cn(
            "whitespace-nowrap rounded-md px-2.5 py-1 font-display text-xs font-semibold transition-colors",
            value === "id"
              ? "bg-yumm-pink text-white"
              : "text-ink-muted hover:text-ink"
          )}
        >
          {idLabel ?? (isUiId ? "Indonesia (ID)" : "Indonesian (ID)")}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={value === "en"}
          onClick={() => onChange("en")}
          className={cn(
            "whitespace-nowrap rounded-md px-2.5 py-1 font-display text-xs font-semibold transition-colors",
            value === "en"
              ? "bg-yumm-pink text-white"
              : "text-ink-muted hover:text-ink"
          )}
        >
          {enLabel ?? "English (EN)"}
        </button>
      </div>
    </div>
  );
}
