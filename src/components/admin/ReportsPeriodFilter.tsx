"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { getMonthName } from "@/lib/calendar";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface ReportsPeriodFilterProps {
  year: number;
  month: number;
}

export function ReportsPeriodFilter({
  year,
  month,
}: ReportsPeriodFilterProps) {
  const router = useRouter();
  const { locale } = useLanguage();
  const [isPending, startTransition] = useTransition();
  const now = new Date();

  const years: number[] = [];
  for (let y = now.getFullYear() - 2; y <= now.getFullYear() + 1; y++) {
    years.push(y);
  }

  function handleChange(newYear: number, newMonth: number) {
    startTransition(() => {
      router.replace(`/admin/reports?year=${newYear}&month=${newMonth}`);
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {isPending && (
        <Loader2 size={15} className="shrink-0 animate-spin text-yumm-pink" />
      )}
      <select
        value={month}
        disabled={isPending}
        onChange={(e) => handleChange(year, Number(e.target.value))}
        className="rounded-yumm border border-border-subtle bg-surface-elevated px-3 py-2 font-display text-xs font-semibold text-ink focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20 disabled:opacity-60 sm:px-4 sm:py-2.5 sm:text-sm"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <option key={i} value={i}>
            {getMonthName(i, locale)}
          </option>
        ))}
      </select>

      <select
        value={year}
        disabled={isPending}
        onChange={(e) => handleChange(Number(e.target.value), month)}
        className="rounded-yumm border border-border-subtle bg-surface-elevated px-3 py-2 font-display text-xs font-semibold text-ink focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20 disabled:opacity-60 sm:px-4 sm:py-2.5 sm:text-sm"
      >
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
}