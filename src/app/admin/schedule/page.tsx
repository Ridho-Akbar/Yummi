import type { Metadata } from "next";
import Link from "next/link";
import {
  getMonthSchedule,
  getOrderCountsByMonth,
} from "@/features/schedule/queries";
import { ScheduleCalendar } from "@/components/admin/ScheduleCalendar";
import { BulkScheduleModal } from "@/components/admin/BulkScheduleModal";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Jadwal — Admin" : "Schedule — Admin",
  };
}

interface SchedulePageProps {
  searchParams: Promise<{ year?: string; month?: string }>;
}

export default async function AdminSchedulePage({
  searchParams,
}: SchedulePageProps) {
  const [params, locale] = await Promise.all([searchParams, getLocale()]);
  const isId = locale === "id";
  const dict = getDictionary(locale);
  const now = new Date();
  const year = params.year ? Number(params.year) : now.getFullYear();
  const month = params.month ? Number(params.month) : now.getMonth();

  const [entries, orderCounts] = await Promise.all([
    getMonthSchedule(year, month),
    getOrderCountsByMonth(year, month),
  ]);

  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;

  return (
    <div className="space-y-4 sm:space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
            {dict.admin.nav.schedule}
          </h1>
          <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
            {isId
              ? "Klik tanggal untuk menandai tersedia atau tidak tersedia."
              : "Click a date to mark kitchen availability or set daily order quotas."}
          </p>
        </div>

        <BulkScheduleModal
          trigger={
            <button
              type="button"
              className="whitespace-nowrap rounded-yumm border border-border-subtle bg-surface-elevated px-3.5 py-2 font-display text-xs font-semibold text-ink transition-colors hover:border-yumm-pink hover:bg-yumm-pink/5 hover:text-yumm-pink sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {isId ? "Atur rentang tanggal" : "Bulk date range"}
            </button>
          }
        />
      </header>

      <div className="flex items-center justify-between gap-2">
        <Link
          href={`/admin/schedule?year=${prevYear}&month=${prevMonth}`}
          className="shrink-0 whitespace-nowrap rounded-yumm px-2.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted sm:px-4 sm:py-2 sm:text-sm"
        >
          ← <span className="hidden sm:inline">{dict.calendar.prev}</span>
        </Link>
        <p className="truncate font-display text-sm font-bold text-ink sm:text-base">
          {dict.calendar.months[month]} {year}
        </p>
        <Link
          href={`/admin/schedule?year=${nextYear}&month=${nextMonth}`}
          className="shrink-0 whitespace-nowrap rounded-yumm px-2.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted sm:px-4 sm:py-2 sm:text-sm"
        >
          <span className="hidden sm:inline">{dict.calendar.next}</span> →
        </Link>
      </div>

      <ScheduleCalendar
        year={year}
        month={month}
        entries={entries}
        orderCounts={orderCounts}
      />
    </div>
  );
}
