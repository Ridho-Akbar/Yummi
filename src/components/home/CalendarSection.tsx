import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getMonthName } from "@/lib/calendar";
import type { CalendarDayData } from "@/features/calendar/queries";
import { CalendarGrid } from "@/components/calendar/CalendarGrid";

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
  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;

  return (
    <section
      id="kalender"
      className="overflow-x-clip bg-surface px-4 py-10 sm:px-6 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-7 text-center sm:mb-9">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
            Kalender Dapur
          </p>
          <h2 className="mt-1.5 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
            Cek Tanggal Tersedia
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-ink-muted sm:text-sm md:text-base">
            Klik salah satu tanggal untuk melihat antrean pesanan yang masuk atau langsung memilih jadwal pengirimanmu.
          </p>
        </div>

        <div className="mb-4 flex items-center justify-between gap-2 sm:mb-5 sm:gap-4">
          <Link
            href={`/?year=${prevYear}&month=${prevMonth}#kalender`}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-border-subtle bg-surface-elevated px-2.5 font-display text-xs font-semibold text-ink transition-colors hover:border-yumm-pink/50 hover:text-yumm-pink dark:hover:text-[#F07A56] sm:h-10 sm:gap-1.5 sm:px-4 sm:text-sm"
          >
            <ChevronLeft size={15} />
            <span>Sebelumnya</span>
          </Link>

          <p className="min-w-0 truncate text-center font-display text-sm font-bold tabular-nums text-ink sm:text-xl">
            {getMonthName(month)} {year}
          </p>

          <Link
            href={`/?year=${nextYear}&month=${nextMonth}#kalender`}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-border-subtle bg-surface-elevated px-2.5 font-display text-xs font-semibold text-ink transition-colors hover:border-yumm-pink/50 hover:text-yumm-pink dark:hover:text-[#F07A56] sm:h-10 sm:gap-1.5 sm:px-4 sm:text-sm"
          >
            <span>Berikutnya</span>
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