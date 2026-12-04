"use client";

import Link from "next/link";
import { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { isPast, toDateString } from "@/lib/calendar";
import type { CalendarDayData } from "@/features/calendar/queries";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface DayDetailModalProps {
  date: Date;
  data: CalendarDayData | null;
  isAdmin?: boolean;
  onClose: () => void;
}

const STATUS_COLORS: Record<string, string> = {
  pending:
    "bg-amber-500/15 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
  confirmed:
    "bg-yumm-pink/15 text-yumm-pink dark:bg-yumm-pink/20 dark:text-[#F07A56]",
  done: "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
  cancelled: "bg-surface-muted text-ink-muted",
};

export function DayDetailModal({
  date,
  data,
  isAdmin = false,
  onClose,
}: DayDetailModalProps) {
  const { locale, dict } = useLanguage();
  const isId = locale === "id";

  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const statusLabels: Record<string, string> = isId
    ? {
        pending: "Pending",
        confirmed: "Dikonfirmasi",
        done: "Selesai",
        cancelled: "Dibatalkan",
      }
    : {
        pending: "Pending",
        confirmed: "Confirmed",
        done: "Completed",
        cancelled: "Cancelled",
      };

  const formatted = date.toLocaleDateString(isId ? "id-ID" : "en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const dateStr = data?.date ?? toDateString(date);
  const orderCount = data?.orders.length ?? 0;
  const unavailable = data?.isAvailable === false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const maxDate = new Date(today);
  maxDate.setMonth(today.getMonth() + 2);

  const compareDate = new Date(date);
  compareDate.setHours(0, 0, 0, 0);

  const past = isPast(date);
  const isTooFar = compareDate > maxDate;

  const canOrder = isAdmin || (!past && !isTooFar && !unavailable);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1B1917]/55 p-3 backdrop-blur-md dark:bg-[#0D0C0B]/75 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md space-y-3.5 rounded-2xl border border-border-subtle bg-surface-elevated p-4 shadow-2xl sm:space-y-4 sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs">
              {isId ? "Detail Tanggal" : "Schedule Details"}
            </p>
            <h2 className="mt-1 break-words font-display text-lg font-bold text-ink sm:text-xl">
              {formatted}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.calendar.closeModal}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
          >
            <X size={18} />
          </button>
        </div>

        {unavailable && (
          <div className="rounded-xl border border-border-subtle bg-surface-muted px-3.5 py-2.5 text-xs text-ink-muted sm:px-4 sm:py-3 sm:text-sm">
            {isId
              ? "Admin menandai tanggal ini tidak tersedia untuk pesanan."
              : "Kitchen is closed for pre-orders on this date."}
          </div>
        )}

        {data?.scheduleNote && (
          <div className="break-words rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-ink sm:px-4 sm:py-3 sm:text-sm">
            <span className="font-semibold">{isId ? "Catatan: " : "Note: "}</span>
            {data.scheduleNote}
          </div>
        )}

        {orderCount > 0 ? (
          <div className="space-y-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs">
              {orderCount} {dict.calendar.ordersQueued}
            </p>
            {data!.orders.map((order) => (
              <div
                key={order.id}
                className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 sm:px-4 sm:py-3"
              >
                <p className="min-w-0 truncate font-display text-xs font-semibold text-ink sm:text-sm">
                  {order.customerName}
                </p>
                <span
                  className={cn(
                    "shrink-0 rounded-lg px-2 py-0.5 text-[11px] font-semibold sm:px-2.5 sm:py-1 sm:text-xs",
                    STATUS_COLORS[order.status]
                  )}
                >
                  {statusLabels[order.status]}
                </span>
              </div>
            ))}
          </div>
        ) : (
          !unavailable && (
            <p className="text-xs text-ink-muted sm:text-sm">
              {dict.calendar.emptySlot}
            </p>
          )
        )}

        {canOrder && (
          <Link
            href={`/order?date=${encodeURIComponent(dateStr)}`}
            className="block rounded-xl bg-yumm-pink px-5 py-2.5 text-center font-display text-xs font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b] sm:py-3 sm:text-sm"
          >
            {dict.calendar.orderForDate}
          </Link>
        )}
      </div>
    </div>
  );
}