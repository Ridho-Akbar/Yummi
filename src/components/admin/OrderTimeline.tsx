"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { OrderStatus } from "@/features/orders/queries";
import type { OrderTimelineEntry } from "@/features/orders/timeline-types";

interface OrderTimelineProps {
  entries: OrderTimelineEntry[];
  orderCreatedAt: string;
  customerName: string;
}

const STATUS_COLORS: Record<OrderStatus, string> = {
  pending: "bg-yumm-coral",
  confirmed: "bg-yumm-lilac",
  done: "bg-emerald-500",
  cancelled: "bg-neutral-400",
};

const STATUS_TEXT: Record<OrderStatus, string> = {
  pending: "text-yumm-coral",
  confirmed: "text-yumm-lilac",
  done: "text-emerald-600 dark:text-emerald-400",
  cancelled: "text-ink-muted",
};

export function OrderTimeline({
  entries,
  orderCreatedAt,
  customerName,
}: OrderTimelineProps) {
  const { locale } = useLanguage();
  const isId = locale === "id";
  const INITIAL_LIMIT = 3;
  const [isExpanded, setIsExpanded] = useState(false);

  const statusLabels: Record<OrderStatus, string> = isId
    ? {
        pending: "Pending",
        confirmed: "Dikonfirmasi",
        done: "Selesai",
        cancelled: "Dibatalkan",
      }
    : {
        pending: "Pending",
        confirmed: "Confirmed",
        done: "Done",
        cancelled: "Cancelled",
      };

  const reversedEntries = [...entries].reverse();
  const visibleEntries = isExpanded
    ? reversedEntries
    : reversedEntries.slice(0, INITIAL_LIMIT);
  const hiddenCount = reversedEntries.length - INITIAL_LIMIT;

  const dateLocale = isId ? "id-ID" : "en-US";
  const createdAtFormatted = new Date(orderCreatedAt).toLocaleString(dateLocale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="space-y-1">
      {visibleEntries.map((entry) => {
        const actorName =
          entry.changedByName ??
          entry.changedByEmail ??
          (isId ? "Sistem" : "System");

        return (
          <TimelineItem
            key={entry.id}
            dotColor={STATUS_COLORS[entry.toStatus]}
            title={
              <>
                {isId ? "Diubah ke" : "Changed to"}{" "}
                <span className={cn("font-semibold", STATUS_TEXT[entry.toStatus])}>
                  {statusLabels[entry.toStatus]}
                </span>
              </>
            }
            subtitle={`${isId ? "oleh" : "by"} ${actorName}`}
            timestamp={new Date(entry.createdAt).toLocaleString(dateLocale, {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
            isLast={false}
          />
        );
      })}

      {!isExpanded && hiddenCount > 0 && (
        <div className="relative flex gap-3 py-2 pl-1">
          <span
            className="absolute left-[10px] top-0 h-full w-0.5 bg-border-subtle"
            aria-hidden
          />
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="relative z-10 flex w-full items-center gap-2 rounded-yumm border border-border-subtle bg-surface-elevated py-2 pl-7 pr-3 text-left text-xs font-semibold text-ink-muted transition-colors hover:border-yumm-pink hover:text-yumm-pink"
          >
            <ChevronDown size={ICON_SIZE.sm} strokeWidth={2.5} />
            {isId
              ? `Lihat ${hiddenCount} riwayat sebelumnya`
              : `Show ${hiddenCount} earlier updates`}
          </button>
        </div>
      )}

      {isExpanded && hiddenCount > 0 && (
        <div className="relative flex gap-3 py-2 pl-1">
          <span
            className="absolute left-[10px] top-0 h-full w-0.5 bg-border-subtle"
            aria-hidden
          />
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            className="relative z-10 flex w-full items-center gap-2 rounded-yumm border border-transparent py-2 pl-7 pr-3 text-left text-xs font-semibold text-ink-muted transition-colors hover:text-yumm-pink"
          >
            <ChevronUp size={ICON_SIZE.sm} strokeWidth={2.5} />
            {isId ? "Sembunyikan riwayat lama" : "Hide older history"}
          </button>
        </div>
      )}

      <TimelineItem
        dotColor="bg-yumm-pink"
        title={isId ? "Pesanan dibuat" : "Order placed"}
        subtitle={customerName}
        timestamp={createdAtFormatted}
        isFirst
        isLast
      />
    </div>
  );
}

interface TimelineItemProps {
  dotColor: string;
  title: React.ReactNode;
  subtitle: string;
  timestamp: string;
  isFirst?: boolean;
  isLast?: boolean;
}

function TimelineItem({
  dotColor,
  title,
  subtitle,
  timestamp,
  isFirst,
  isLast,
}: TimelineItemProps) {
  return (
    <div className="relative flex gap-3 pb-4 pl-1 last:pb-0">
      {!isLast && (
        <span
          className="absolute left-[10px] top-4 h-full w-0.5 bg-border-subtle"
          aria-hidden
        />
      )}

      <span
        className={cn(
          "relative z-10 mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
          dotColor,
          isFirst && "ring-4 ring-yumm-pink/15"
        )}
        aria-hidden
      />

      <div className="min-w-0 flex-1">
        <p className="break-words text-xs text-ink sm:text-sm">{title}</p>
        <p className="mt-0.5 truncate text-[11px] text-ink-muted sm:text-xs">
          {subtitle}
        </p>
        <p className="mt-0.5 font-mono text-[10px] text-ink-muted/70 sm:mt-1 sm:text-[11px]">
          {timestamp}
        </p>
      </div>
    </div>
  );
}