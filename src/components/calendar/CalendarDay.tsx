"use client";

import { cn } from "@/lib/utils";
import { isSameMonth, isPast } from "@/lib/calendar";
import type { CalendarDayData } from "@/features/calendar/queries";

interface CalendarDayProps {
  date: Date;
  currentYear: number;
  currentMonth: number;
  todayStr: string;
  data?: CalendarDayData;
  onClick: (data: CalendarDayData | null, date: Date) => void;
}

export function CalendarDay({
  date,
  currentYear,
  currentMonth,
  todayStr,
  data,
  onClick,
}: CalendarDayProps) {
  const inMonth = isSameMonth(date, currentYear, currentMonth);
  const past = isPast(date, todayStr);
  const orderCount = data?.orders.length ?? 0;
  const unavailable = data?.isAvailable === false;

  const hasContent = orderCount > 0 || unavailable;
  const clickable = inMonth && (hasContent || !past);

  return (
    <button
      type="button"
      onClick={() => clickable && onClick(data ?? null, date)}
      disabled={!clickable}
      className={cn(
        "relative flex aspect-square flex-col items-center justify-center rounded-xl border border-transparent p-1 transition-all duration-150",
        inMonth ? "text-ink" : "text-ink-muted/35",
        past && "opacity-45",
        unavailable &&
          inMonth &&
          "border-border-subtle bg-surface-muted text-ink-muted",
        orderCount > 0 &&
          inMonth &&
          !unavailable &&
          "border-yumm-pink/25 bg-yumm-pink/12 dark:bg-yumm-pink/18",
        clickable &&
          "hover:border-yumm-pink/45 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/15",
        !clickable && "cursor-default"
      )}
    >
      <span className="font-mono text-sm font-semibold tabular-nums">
        {date.getDate()}
      </span>

      {orderCount > 0 && inMonth && (
        <span className="absolute bottom-1.5 flex gap-0.5">
          {data!.orders.slice(0, 3).map((order) => (
            <span
              key={order.id}
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                order.status === "pending" && "bg-amber-500",
                order.status === "confirmed" && "bg-yumm-pink",
                order.status === "done" && "bg-emerald-500",
                order.status === "cancelled" && "bg-ink-muted/50"
              )}
            />
          ))}
        </span>
      )}

      {unavailable && inMonth && orderCount === 0 && (
        <span className="absolute bottom-1 font-mono text-[10px] font-bold text-ink-muted">
          ×
        </span>
      )}
    </button>
  );
}