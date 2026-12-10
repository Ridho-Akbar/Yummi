"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CalendarDayData } from "@/features/calendar/queries";
import { CalendarGrid } from "@/components/calendar/CalendarGrid";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { CornerOrbitDecor } from "@/components/decor/SectionDecorations";

interface CalendarSectionProps {
  year: number;
  month: number;
  days: CalendarDayData[];
  isAdmin?: boolean;
}

export function CalendarSection({
  year,
  month,
  days,
  isAdmin,
}: CalendarSectionProps) {
  const { dict } = useLanguage();
  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;
  const monthLabel = dict.calendar.months[month] ?? "";

  return (
    <section
      id="kalender"
      className="relative overflow-x-clip bg-surface bg-pattern-grid px-4 py-8 sm:px-6 sm:py-16 lg:py-20"
    >
      <CornerOrbitDecor variant="right" />
      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="mb-5 text-center sm:mb-9">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-accent sm:text-xs">
            {dict.calendar.kicker}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
            {dict.calendar.title}
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm md:text-base">
            {dict.calendar.subtitle}
          </p>
        </div>

        <div className="mb-3.5 flex items-center justify-between gap-2 sm:mb-5 sm:gap-4">
          <Link
            href={`/?year=${prevYear}&month=${prevMonth}#kalender`}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-border-subtle bg-surface-elevated px-2.5 font-display text-xs font-semibold text-ink transition-colors hover:border-yumm-pink/50 hover:text-yumm-pink dark:hover:text-yumm-accent sm:h-10 sm:gap-1.5 sm:px-4 sm:text-sm"
          >
            <ChevronLeft size={15} />
            <span>{dict.calendar.prev}</span>
          </Link>

          <p className="min-w-0 truncate text-center font-display text-sm font-bold tabular-nums text-ink sm:text-xl">
            {monthLabel} {year}
          </p>

          <Link
            href={`/?year=${nextYear}&month=${nextMonth}#kalender`}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-border-subtle bg-surface-elevated px-2.5 font-display text-xs font-semibold text-ink transition-colors hover:border-yumm-pink/50 hover:text-yumm-pink dark:hover:text-yumm-accent sm:h-10 sm:gap-1.5 sm:px-4 sm:text-sm"
          >
            <span>{dict.calendar.next}</span>
            <ChevronRight size={15} />
          </Link>
        </div>

        <CalendarGrid
          year={year}
          month={month}
          days={days}
          isAdmin={isAdmin}
        />
      </div>
    </section>
  );
}