"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { OrderCalendarDayModal } from "./OrderCalendarDayModal";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  getCalendarGrid,
  getDayNames,
  getMonthName,
  isSameMonth,
  toDateString,
} from "@/lib/calendar";
import type {
  AdminOrderListItem,
  DayOrderSummary,
  OrderStatus,
} from "@/features/orders/queries";

interface OrderCalendarProps {
  year: number;
  month: number;
  summary: DayOrderSummary[];
  ordersByDate: Record<string, AdminOrderListItem[]>;
  totalRevenue: number;
  totalCount: number;
}

const STATUS_PRIORITY: OrderStatus[] = [
  "pending",
  "confirmed",
  "done",
  "cancelled",
];

function dominantStatus(statuses: OrderStatus[]): OrderStatus | null {
  for (const status of STATUS_PRIORITY) {
    if (statuses.includes(status)) return status;
  }
  return null;
}

function dayBackground(status: OrderStatus | null): string {
  switch (status) {
    case "pending":
      return "bg-yumm-pink/20";
    case "confirmed":
      return "bg-yumm-lilac/15";
    case "done":
      return "bg-yumm-mint/30";
    case "cancelled":
      return "bg-surface-muted opacity-70";
    default:
      return "bg-surface-muted";
  }
}

export function OrderCalendar({
  year,
  month,
  summary,
  ordersByDate,
  totalRevenue,
  totalCount,
}: OrderCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const { locale } = useLanguage();
  const isId = locale === "id";
  const grid = getCalendarGrid(year, month);
  const summaryMap = new Map(summary.map((s) => [s.date, s]));

  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;

  const selectedOrders = selectedDate
    ? ordersByDate[selectedDate] ?? []
    : [];

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <Link
          href={`/admin/orders?year=${prevYear}&month=${prevMonth}`}
          className="shrink-0 whitespace-nowrap rounded-yumm px-2.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted sm:px-4 sm:py-2 sm:text-sm"
        >
          ← <span className="hidden sm:inline">{isId ? "Sebelumnya" : "Previous"}</span>
        </Link>
        <div className="min-w-0 text-center">
          <p className="truncate font-display text-sm font-bold text-ink sm:text-base">
            {getMonthName(month, locale)} {year}
          </p>
          {totalCount > 0 && (
            <p className="mt-0.5 truncate text-[11px] text-ink-muted sm:text-xs">
              {totalCount} {isId ? "pesanan" : "orders"} ·{" "}
              <span className="font-mono font-semibold text-yumm-pink dark:text-[#F07A56]">
                Rp{totalRevenue.toLocaleString("id-ID")}
              </span>
            </p>
          )}
        </div>
        <Link
          href={`/admin/orders?year=${nextYear}&month=${nextMonth}`}
          className="shrink-0 whitespace-nowrap rounded-yumm px-2.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted sm:px-4 sm:py-2 sm:text-sm"
        >
          <span className="hidden sm:inline">{isId ? "Berikutnya" : "Next"}</span> →
        </Link>
      </div>

      <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-3 shadow-sm sm:p-6">
        <div className="mb-2 grid grid-cols-7 gap-1">
          {getDayNames(locale).map((name) => (
            <div
              key={name}
              className="py-1.5 text-center text-[10px] font-semibold uppercase tracking-wide text-ink-muted sm:py-2 sm:text-xs"
            >
              {name}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {grid.map((date) => {
            const key = toDateString(date);
            const entry = summaryMap.get(key);
            const inMonth = isSameMonth(date, year, month);
            const count = entry?.count ?? 0;
            const dominant = entry ? dominantStatus(entry.statuses) : null;

            return (
              <button
                key={key}
                type="button"
                disabled={!inMonth || count === 0}
                onClick={() => count > 0 && setSelectedDate(key)}
                className={cn(
                  "relative flex aspect-square flex-col items-center justify-center",
                  "rounded-yumm p-1 transition-all duration-150",
                  !inMonth && "cursor-default opacity-30",
                  inMonth && count > 0 && "hover:scale-105",
                  inMonth && dayBackground(dominant),
                  inMonth && count === 0 && "bg-surface-muted"
                )}
              >
                {count > 0 && inMonth && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-yumm-pink px-1 font-display text-[10px] font-bold text-white">
                    {count > 9 ? "9+" : count}
                  </span>
                )}
                <span className="font-display text-sm font-semibold text-ink">
                  {date.getDate()}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-ink-muted">
          <Legend color="bg-yumm-pink/30" label="Pending" />
          <Legend color="bg-yumm-lilac/25" label={isId ? "Dikonfirmasi" : "Confirmed"} />
          <Legend color="bg-yumm-mint/50" label={isId ? "Selesai" : "Done"} />
          <Legend
            color="bg-surface-muted border border-border-subtle"
            label={isId ? "Dibatalkan" : "Cancelled"}
          />
        </div>
      </div>

      {selectedDate && (
        <OrderCalendarDayModal
          date={selectedDate}
          orders={selectedOrders}
          onClose={() => setSelectedDate(null)}
        />
      )}
    </>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={cn("h-3 w-3 rounded-sm", color)} />
      <span>{label}</span>
    </div>
  );
}