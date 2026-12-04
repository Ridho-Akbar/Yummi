"use client";

import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageToggle({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const { locale, setLocale, dict } = useLanguage();

  return (
    <div
      role="group"
      aria-label={dict.common.switchLangLabel}
      className={cn(
        "inline-flex shrink-0 items-center rounded-xl border border-border-subtle bg-surface-elevated p-0.5",
        compact ? "h-9" : "h-9 sm:h-10",
        className
      )}
    >
      {(["en", "id"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={cn(
              "inline-flex h-full items-center justify-center rounded-lg font-mono text-[11px] font-semibold uppercase tracking-wide transition-colors",
              compact ? "px-2" : "px-2 sm:px-2.5",
              active
                ? "bg-yumm-pink text-white shadow-xs"
                : "text-ink-muted hover:text-ink"
            )}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
