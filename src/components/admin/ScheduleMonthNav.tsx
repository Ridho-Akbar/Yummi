"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

interface ScheduleMonthNavProps {
  year: number;
  month: number;
  monthLabel: string;
  prevLabel: string;
  nextLabel: string;
  prevYear: number;
  prevMonth: number;
  nextYear: number;
  nextMonth: number;
}

export function ScheduleMonthNav({
  year,
  monthLabel,
  prevLabel,
  nextLabel,
  prevYear,
  prevMonth,
  nextYear,
  nextMonth,
}: ScheduleMonthNavProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [direction, setDirection] = useState<"prev" | "next" | null>(null);

  function goTo(targetYear: number, targetMonth: number, dir: "prev" | "next") {
    setDirection(dir);
    startTransition(() => {
      router.push(`/admin/schedule?year=${targetYear}&month=${targetMonth}`);
    });
  }

  return (
    <div className="flex items-center justify-between gap-2">
      <button
        type="button"
        disabled={isPending}
        onClick={() => goTo(prevYear, prevMonth, "prev")}
        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-yumm px-2.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted disabled:opacity-60 sm:px-4 sm:py-2 sm:text-sm"
      >
        {isPending && direction === "prev" ? (
          <Loader2 size={14} className="animate-spin text-yumm-pink" />
        ) : (
          <ChevronLeft size={14} strokeWidth={2.3} />
        )}
        <span className="hidden sm:inline">{prevLabel}</span>
      </button>

      <p className="flex items-center gap-2 truncate font-display text-sm font-bold text-ink sm:text-base">
        <span>
          {monthLabel} {year}
        </span>
        {isPending && (
          <Loader2 size={14} className="shrink-0 animate-spin text-yumm-pink" />
        )}
      </p>

      <button
        type="button"
        disabled={isPending}
        onClick={() => goTo(nextYear, nextMonth, "next")}
        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-yumm px-2.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted disabled:opacity-60 sm:px-4 sm:py-2 sm:text-sm"
      >
        <span className="hidden sm:inline">{nextLabel}</span>
        {isPending && direction === "next" ? (
          <Loader2 size={14} className="animate-spin text-yumm-pink" />
        ) : (
          <ChevronRight size={14} strokeWidth={2.3} />
        )}
      </button>
    </div>
  );
}
