"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { LogDaysFilter } from "@/features/users/types";

interface RoleLogsFilterProps {
  current: LogDaysFilter;
}

export function RoleLogsFilter({ current }: RoleLogsFilterProps) {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const filters: { value: LogDaysFilter; label: string; param: string }[] = [
    { value: 7, label: isEn ? "Last 7 days" : "7 hari terakhir", param: "7" },
    {
      value: 30,
      label: isEn ? "Last 30 days" : "30 hari terakhir",
      param: "30",
    },
    { value: null, label: isEn ? "All" : "Semua", param: "all" },
  ];

  function buildHref(value: LogDaysFilter): string {
    const params = new URLSearchParams();
    if (value !== null) params.set("days", String(value));
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const active = current === filter.value;
        return (
          <Link
            key={filter.param}
            href={buildHref(filter.value)}
            className={cn(
              "rounded-full px-4 py-1.5 font-display text-xs font-semibold transition-colors",
              active
                ? "bg-yumm-pink text-white"
                : "border border-border-subtle bg-surface-elevated text-ink-muted hover:text-ink"
            )}
          >
            {filter.label}
          </Link>
        );
      })}
    </div>
  );
}
