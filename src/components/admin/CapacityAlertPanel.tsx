"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  PencilLine,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductModal } from "./ProductModal";
import { formatLongDate } from "@/lib/calendar";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Product } from "@/types";
import type { CapacityAlertGroup } from "@/features/admin/queries";

interface CapacityAlertPanelProps {
  groups: CapacityAlertGroup[];
  products: Product[];
}

export function CapacityAlertPanel({
  groups,
  products,
}: CapacityAlertPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const { locale } = useLanguage();
  const isId = locale === "id";
  const productMap = new Map(products.map((p) => [p.id, p]));

  const totalItems = groups.reduce((sum, g) => sum + g.items.length, 0);

  if (groups.length === 0) {
    return (
      <div className="flex items-center gap-3 rounded-yumm-lg border border-border-subtle bg-surface-elevated px-4 py-3.5 shadow-sm sm:px-5 sm:py-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yumm-mint/30">
          <CheckCircle2
            size={16}
            className="text-emerald-700 dark:text-emerald-300"
            strokeWidth={2.2}
          />
        </div>
        <p className="min-w-0 text-xs text-ink-muted sm:text-sm">
          <span className="font-display font-semibold text-ink">
            {isId ? "Kapasitas aman." : "Capacity healthy."}
          </span>{" "}
          {isId
            ? "Tidak ada produk yang hampir limit."
            : "No dishes are close to their daily limit."}
        </p>
      </div>
    );
  }

  const flatItems = groups.flatMap((g) =>
    g.items.map((item) => ({
      ...item,
      date: g.date,
    }))
  );
  const previewItems = flatItems.slice(0, 3);
  const remainingCount = flatItems.length - previewItems.length;

  return (
    <div className="overflow-hidden rounded-yumm-lg border border-yumm-lemon/40 bg-surface-elevated shadow-sm">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3.5 transition-colors hover:bg-yumm-lemon/5 sm:gap-3 sm:px-5 sm:py-4"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yumm-lemon/50 sm:h-7 sm:w-7">
            <AlertTriangle
              size={13}
              className="text-ink"
              strokeWidth={2.5}
            />
          </span>
          <span className="truncate font-display text-xs font-bold text-ink sm:text-sm">
            {isId ? "Produk Hampir Limit" : "High Capacity Utilization"}
          </span>
          <span className="shrink-0 rounded-full bg-yumm-lemon/60 px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
            {totalItems}
          </span>
        </div>
        <span className="flex shrink-0 items-center gap-1 whitespace-nowrap text-[11px] text-ink-muted sm:text-xs">
          {expanded ? (isId ? "Tutup" : "Close") : isId ? "Detail" : "Details"}
          {expanded ? (
            <ChevronDown size={14} strokeWidth={2.5} />
          ) : (
            <ChevronRight size={14} strokeWidth={2.5} />
          )}
        </span>
      </button>

      {!expanded && (
        <div className="space-y-1 px-4 pb-3.5 sm:px-5 sm:pb-4">
          {previewItems.map((item, index) => {
            const isFull = item.utilization >= 100;
            const remaining = Math.max(
              item.dailyCapacity - item.usedQty,
              0
            );

            return (
              <div
                key={`${item.productId}-${item.date}-${index}`}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <span className="truncate text-ink">
                  <span className="font-display font-semibold">
                    {item.productName}
                  </span>{" "}
                  <span className="text-ink-muted">
                    · {formatLongDate(item.date, locale)}
                  </span>
                </span>
                <span
                  className={cn(
                    "shrink-0 font-display font-semibold",
                    isFull ? "text-yumm-coral" : "text-ink-muted"
                  )}
                >
                  {isFull
                    ? isId
                      ? "PENUH"
                      : "FULL"
                    : isId
                    ? `${remaining} sisa`
                    : `${remaining} left`}
                </span>
              </div>
            );
          })}
          {remainingCount > 0 && (
            <p className="pt-1 text-[11px] text-ink-muted">
              + {remainingCount} {isId ? "lainnya" : "more"}
            </p>
          )}
        </div>
      )}

      {expanded && (
        <div className="space-y-4 border-t border-yumm-lemon/30 bg-yumm-lemon/[0.03] px-5 py-4">
          {groups.map((group) => (
            <div key={group.date} className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {formatLongDate(group.date, locale)}
              </p>
              <div className="space-y-1.5">
                {group.items.map((item) => {
                  const product = productMap.get(item.productId);
                  const isFull = item.utilization >= 100;
                  const remaining = Math.max(
                    item.dailyCapacity - item.usedQty,
                    0
                  );

                  return (
                    <div
                      key={item.productId}
                      className="flex items-center justify-between gap-3 rounded-yumm border border-border-subtle bg-surface-elevated px-3 py-2"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-semibold text-ink">
                          {item.productName}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {isFull ? (
                            <span className="font-semibold text-yumm-coral">
                              {isId
                                ? `Penuh — ${item.usedQty} dari ${item.dailyCapacity}`
                                : `Full — ${item.usedQty} of ${item.dailyCapacity}`}
                            </span>
                          ) : isId ? (
                            <>
                              {item.usedQty} dari {item.dailyCapacity} · sisa{" "}
                              {remaining}
                            </>
                          ) : (
                            <>
                              {item.usedQty} of {item.dailyCapacity} ·{" "}
                              {remaining} left
                            </>
                          )}
                        </p>
                      </div>

                      {product && (
                        <ProductModal
                          product={product}
                          trigger={
                            <button
                              type="button"
                              title={isId ? "Naikkan kapasitas" : "Increase capacity"}
                              className={cn(
                                "inline-flex shrink-0 items-center gap-1.5 rounded-yumm border px-2.5 py-1.5",
                                "font-display text-[11px] font-semibold transition-colors",
                                isFull
                                  ? "border-yumm-coral/40 text-yumm-coral hover:bg-yumm-coral/10"
                                  : "border-border-subtle text-ink-muted hover:border-yumm-pink hover:bg-yumm-pink/5 hover:text-yumm-pink"
                              )}
                            >
                              <PencilLine size={12} strokeWidth={2.5} />
                              Edit
                            </button>
                          }
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="pt-1 text-right">
            <Link
              href="/admin/products"
              className="text-xs font-semibold text-yumm-pink underline-offset-4 hover:underline"
            >
              {isId ? "Kelola produk →" : "Manage dishes →"}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}