"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  Phone,
  Truck,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { TodayOrderItem } from "@/features/admin/queries";
import type { OrderStatus } from "@/features/orders/queries";

interface TodayOrdersPanelProps {
  orders: TodayOrderItem[];
}

export function TodayOrdersPanel({ orders }: TodayOrdersPanelProps) {
  const { locale } = useLanguage();
  const isId = locale === "id";

  const statusMeta: Record<
    OrderStatus,
    { label: string; Icon: typeof CircleDashed; color: string; bg: string }
  > = {
    pending: {
      label: "Pending",
      Icon: CircleDashed,
      color: "text-yumm-coral",
      bg: "bg-yumm-coral/10",
    },
    confirmed: {
      label: isId ? "Siap kirim" : "Ready",
      Icon: Truck,
      color: "text-yumm-lilac",
      bg: "bg-yumm-lilac/15",
    },
    done: {
      label: isId ? "Selesai" : "Done",
      Icon: CheckCircle2,
      color: "text-emerald-700 dark:text-emerald-300",
      bg: "bg-yumm-mint/30",
    },
    cancelled: {
      label: isId ? "Batal" : "Cancelled",
      Icon: XCircle,
      color: "text-ink-muted",
      bg: "bg-surface-muted",
    },
  };

  const paymentMetaMap: Record<string, { label: string; color: string }> = {
    unpaid: {
      label: isId ? "Belum bayar" : "Unpaid",
      color: "text-yumm-coral",
    },
    dp: { label: isId ? "DP" : "Deposit", color: "text-ink" },
    paid: {
      label: isId ? "Lunas" : "Paid",
      color: "text-emerald-700 dark:text-emerald-300",
    },
  };

  if (orders.length === 0) {
    return (
      <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-muted sm:h-10 sm:w-10">
            <CheckCircle2
              size={18}
              className="text-ink-muted"
              strokeWidth={2.2}
            />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-sm font-bold text-ink sm:text-base">
              {isId ? "Pesanan Hari Ini" : "Today's Deliveries"}
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              {isId
                ? "Tidak ada pesanan yang harus dikirim hari ini."
                : "No orders scheduled for delivery today."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const actionable = orders.filter((o) => o.status !== "done");
  const doneCount = orders.filter((o) => o.status === "done").length;

  return (
    <div className="rounded-yumm-lg border-2 border-yumm-pink/30 bg-gradient-to-br from-yumm-pink/[0.06] to-surface-elevated p-4 shadow-sm sm:p-5">
      <header className="mb-3.5 flex flex-wrap items-start justify-between gap-2.5 sm:mb-4 sm:gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yumm-pink text-white sm:h-7 sm:w-7">
              <Truck size={13} strokeWidth={2.5} />
            </span>
            <h2 className="font-display text-sm font-bold text-ink sm:text-base">
              {isId ? "Pesanan Hari Ini" : "Today's Deliveries"}
            </h2>
            <span className="rounded-full bg-yumm-coral px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              {actionable.length}
            </span>
          </div>
          <p className="mt-1 text-xs text-ink-muted sm:mt-1.5">
            {isId
              ? actionable.length > 0
                ? `${actionable.length} pesanan perlu ditangani, ${doneCount} sudah selesai.`
                : `${doneCount} pesanan sudah selesai. Mantap!`
              : actionable.length > 0
              ? `${actionable.length} orders to fulfill, ${doneCount} completed.`
              : `All ${doneCount} orders completed!`}
          </p>
        </div>
        <Link
          href="/admin/orders?view=list&date=today"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-yumm border border-yumm-pink/30 bg-surface-elevated px-3 py-1.5 font-display text-xs font-semibold text-yumm-pink transition-colors hover:bg-yumm-pink hover:text-white dark:text-[#F07A56]"
        >
          {isId ? "Lihat semua" : "View all"}
          <ArrowRight size={12} strokeWidth={2.5} />
        </Link>
      </header>

      <div className="grid gap-2 sm:grid-cols-2">
        {orders.map((order) => {
          const meta = statusMeta[order.status];
          const StatusIcon = meta.Icon;
          const paymentMeta =
            paymentMetaMap[order.paymentStatus] ?? paymentMetaMap.unpaid;
          const remaining = order.total - order.amountPaid;
          const isActionable = order.status !== "done";

          return (
            <Link
              key={order.id}
              href={`/admin/orders/${order.orderCode}`}
              className={cn(
                "group min-w-0 rounded-yumm border bg-surface-elevated p-3 transition-all hover:-translate-y-0.5 hover:shadow-md",
                isActionable
                  ? "border-border-subtle hover:border-yumm-pink"
                  : "border-border-subtle opacity-75"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="truncate font-mono text-[10px] font-semibold text-ink-muted">
                  {order.orderCode}
                </p>
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-display text-[10px] font-semibold uppercase",
                    meta.bg,
                    meta.color
                  )}
                >
                  <StatusIcon size={10} strokeWidth={2.5} />
                  {meta.label}
                </span>
              </div>

              <p className="mt-1.5 truncate font-display text-xs font-semibold text-ink sm:mt-2 sm:text-sm">
                {order.customerName}
              </p>

              <div className="mt-1 flex items-center gap-1.5 text-[11px] text-ink-muted">
                <Phone size={10} strokeWidth={2.5} className="shrink-0" />
                <span className="truncate">{order.customerPhone}</span>
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 border-t border-border-subtle pt-2">
                <div className="min-w-0 truncate text-[10px]">
                  <span className={cn("font-semibold", paymentMeta.color)}>
                    {paymentMeta.label}
                  </span>
                  {order.paymentStatus === "dp" && remaining > 0 && (
                    <span className="ml-1.5 text-ink-muted">
                      · {isId ? "sisa" : "bal."} Rp{remaining.toLocaleString("id-ID")}
                    </span>
                  )}
                </div>
                <p className="shrink-0 font-mono text-xs font-bold tabular-nums text-yumm-pink dark:text-[#F07A56]">
                  Rp{order.total.toLocaleString("id-ID")}
                </p>
              </div>

              <p className="mt-1 text-[10px] text-ink-muted">
                {order.itemCount} {isId ? "item" : order.itemCount === 1 ? "item" : "items"}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
