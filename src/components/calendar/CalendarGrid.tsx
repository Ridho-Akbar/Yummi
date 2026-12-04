"use client";

import { useMemo, useState } from "react";
import { CalendarDay } from "./CalendarDay";
import { DayDetailModal } from "./DayDetailModal";
import {
  getCalendarGrid,
  getDayNames,
  getTodayString,
  toDateString,
} from "@/lib/calendar";
import type { CalendarDayData } from "@/features/calendar/queries";

interface CalendarGridProps {
  year: number;
  month: number;
  days: CalendarDayData[];
  isAdmin?: boolean;
}

export function CalendarGrid({
  year,
  month,
  days,
  isAdmin,
}: CalendarGridProps) {
  const [selected, setSelected] = useState<{
    date: Date;
    data: CalendarDayData | null;
  } | null>(null);

  const grid = getCalendarGrid(year, month);
  const dayNames = getDayNames();
  const dataByDate = useMemo(() => {
    const map: Record<string, CalendarDayData> = {};
    for (const d of days) {
      map[d.date] = d;
    }
    return map;
  }, [days]);
  const todayStr = getTodayString();

  function handleDayClick(data: CalendarDayData | null, date: Date) {
    setSelected({ date, data });
  }

  return (
    <>
      <div className="rounded-2xl border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6">
        <div className="mb-2 grid grid-cols-7 gap-1.5">
          {dayNames.map((name) => (
            <div
              key={name}
              className="py-2 text-center font-mono text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              {name}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {grid.map((date) => {
            const key = toDateString(date);
            return (
              <CalendarDay
                key={key}
                date={date}
                currentYear={year}
                currentMonth={month}
                todayStr={todayStr}
                data={dataByDate[key]}
                onClick={handleDayClick}
              />
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-5 border-t border-border-subtle pt-4 text-xs text-ink-muted">
          <Legend color="bg-yumm-pink/25 border border-yumm-pink/40" label="Ada pesanan" />
          <Legend color="bg-surface-muted border border-border-subtle" label="Dapur tutup" />
          <Legend color="bg-emerald-500/20 border border-emerald-500/40" label="Slot terbuka" />
        </div>
      </div>

      {selected && (
        <DayDetailModal
          date={selected.date}
          data={selected.data}
          isAdmin={isAdmin}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-3 w-3 rounded-sm ${color}`} />
      <span>{label}</span>
    </div>
  );
}