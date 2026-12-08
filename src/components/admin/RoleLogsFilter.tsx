"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { LogDaysFilter } from "@/features/users/types";

interface RoleLogsFilterProps {
  current: LogDaysFilter;
}

export function RoleLogsFilter({ current }: RoleLogsFilterProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [isPending, startTransition] = useTransition();
  const [pendingParam, setPendingParam] = useState<string | null>(null);

  const filters: { value: LogDaysFilter; label: string; param: string }[] = [
    { value: 7, label: isEn ? "Last 7 days" : "7 hari terakhir", param: "7" },
    {
      value: 30,
      label: isEn ? "Last 30 days" : "30 hari terakhir",
      param: "30",
    },
    { value: null, label: isEn ? "All" : "Semua", param: "all" },
  ];

  function handleSelect(value: LogDaysFilter, param: string) {
    const params = new URLSearchParams();
    if (value !== null) params.set("days", String(value));
    const qs = params.toString();
    const href = qs ? `${pathname}?${qs}` : pathname;
    setPendingParam(param);
    startTransition(() => {
      router.push(href);
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const active = current === filter.value;
        const loading = isPending && pendingParam === filter.param;
        return (
          <button
            key={filter.param}
            type="button"
            disabled={isPending}
            onClick={() => handleSelect(filter.value, filter.param)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-xs font-semibold transition-colors disabled:opacity-70",
              active
                ? "bg-yumm-pink text-white"
                : "border border-border-subtle bg-surface-elevated text-ink-muted hover:text-ink"
            )}
          >
            {loading && <Loader2 size={12} className="animate-spin" />}
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
