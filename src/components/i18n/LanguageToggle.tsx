"use client";

import { Loader2 } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageToggle({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const { locale, setLocale, dict, isPending } = useLanguage();

  return (
    <div
      role="group"
      aria-label={dict.common.switchLangLabel}
      aria-busy={isPending}
      className={cn(
        "inline-flex shrink-0 items-center gap-0.5 rounded-xl border border-border-subtle bg-surface-elevated p-0.5",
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
            disabled={isPending}
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={cn(
              "inline-flex h-full items-center justify-center gap-1 rounded-lg font-mono text-[11px] font-semibold uppercase tracking-wide transition-colors disabled:opacity-70",
              compact ? "px-2" : "px-2 sm:px-2.5",
              active
                ? "bg-yumm-pink text-white shadow-xs"
                : "text-ink-muted hover:text-ink"
            )}
          >
            {isPending && !active ? (
              <Loader2 size={10} className="animate-spin" />
            ) : null}
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
