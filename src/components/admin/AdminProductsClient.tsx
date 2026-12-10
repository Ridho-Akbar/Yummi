"use client";

import Image from "next/image";
import { useCallback, useMemo, useOptimistic, useState, useTransition } from "react";
import { Expand, HelpCircle, Loader2, Search, UtensilsCrossed, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ProductModal } from "./ProductModal";
import { InlineStockEditor } from "./InlineStockEditor";
import { InlineCapacityEditor } from "./InlineCapacityEditor";
import { toggleProductAvailability } from "@/features/products/actions";
import { getLocalizedProductText } from "@/features/products/translations";
import {
  ImageViewerModal,
  type ImageViewerItem,
} from "@/components/ui/ImageViewerModal";
import type { ProductCapacity } from "@/features/orders/queries";
import type { Product } from "@/types";

type ProductFilter = "all" | "active" | "low_stock" | "inactive";

interface AdminProductsClientProps {
  products: Product[];
  todayCapacities?: Record<string, ProductCapacity>;
}

export function AdminProductsClient({
  products,
  todayCapacities = {},
}: AdminProductsClientProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ProductFilter>("all");
  const [showGuide, setShowGuide] = useState(false);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [optimisticProducts, updateOptimistic] = useOptimistic(
    products,
    (state: Product[], update: { id: string; isAvailable: boolean }) =>
      state.map((p) =>
        p.id === update.id ? { ...p, is_available: update.isAvailable } : p
      )
  );

  const isProductLowStockOrNearLimit = useCallback(
    (p: Product): boolean => {
      if (p.ready_stock < 3) return true;
      const cap = todayCapacities[p.id];
      if (p.daily_capacity > 0 && cap && cap.remaining <= 3) return true;
      return false;
    },
    [todayCapacities]
  );

  const counts = useMemo(() => {
    let active = 0;
    let lowStock = 0;
    let inactive = 0;
    for (const p of optimisticProducts) {
      if (p.is_available) active++;
      else inactive++;
      if (isProductLowStockOrNearLimit(p)) lowStock++;
    }
    return {
      all: optimisticProducts.length,
      active,
      low_stock: lowStock,
      inactive,
    };
  }, [optimisticProducts, isProductLowStockOrNearLimit]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return optimisticProducts.filter((p) => {
      if (filter === "active" && !p.is_available) return false;
      if (filter === "inactive" && p.is_available) return false;
      if (filter === "low_stock" && !isProductLowStockOrNearLimit(p))
        return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.description?.toLowerCase().includes(q) ?? false) ||
        (p.nameEn?.toLowerCase().includes(q) ?? false) ||
        (p.descriptionEn?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [optimisticProducts, filter, query, isProductLowStockOrNearLimit]);

  const viewableItems = useMemo<ImageViewerItem[]>(
    () =>
      filtered
        .filter((p): p is Product & { image_url: string } => Boolean(p.image_url))
        .map((p) => {
          const localized = getLocalizedProductText(p, locale);
          return {
            src: p.image_url,
            alt: localized.name,
            title: localized.name,
            subtitle: `Rp${Number(p.price).toLocaleString("id-ID")}`,
          };
        }),
    [filtered, locale]
  );

  const openViewer = useCallback(
    (product: Product) => {
      if (!product.image_url) return;
      const localized = getLocalizedProductText(product, locale);
      const idx = viewableItems.findIndex(
        (item) =>
          item.src === product.image_url && item.title === localized.name
      );
      setViewerIndex(idx >= 0 ? idx : 0);
    },
    [viewableItems, locale]
  );

  const filterTabs: { id: ProductFilter; label: string; count: number }[] = [
    { id: "all", label: isEn ? "All" : "Semua", count: counts.all },
    { id: "active", label: isEn ? "Active" : "Aktif", count: counts.active },
    {
      id: "low_stock",
      label: isEn ? "Low Stock" : "Stok Menipis",
      count: counts.low_stock,
    },
    { id: "inactive", label: isEn ? "Inactive" : "Nonaktif", count: counts.inactive },
  ];

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-border-subtle bg-surface-elevated p-6 text-center shadow-sm sm:p-8">
        <p className="text-xs text-ink-muted sm:text-sm">
          {isEn
            ? "No products yet. Add your first product to start selling."
            : "Belum ada produk. Tambah produk pertama untuk mulai berjualan."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3.5 sm:space-y-4">
      <div className="rounded-2xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 shadow-sm sm:px-4">
        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          className="flex w-full items-center justify-between gap-2 text-left"
        >
          <span className="inline-flex items-center gap-2 font-display text-xs font-semibold text-ink sm:text-sm">
            <HelpCircle size={15} className="shrink-0 text-yumm-accent" />
            {isEn
              ? "Guide: Ready Stock vs Daily Cook Quota"
              : "Panduan: Beda Stok Jadi vs Kuota Masak / Hari"}
          </span>
          <span className="shrink-0 text-xs font-semibold text-yumm-accent">
            {showGuide
              ? isEn
                ? "Hide"
                : "Tutup"
              : isEn
                ? "Show"
                : "Lihat"}
          </span>
        </button>

        {showGuide && (
          <div className="mt-2.5 grid gap-2.5 border-t border-border-subtle pt-2.5 text-xs text-ink-muted sm:grid-cols-2">
            <div className="rounded-xl bg-surface p-2.5">
              <p className="font-display font-semibold text-ink">
                {isEn ? "1. Ready Stock (Today)" : "1. Stok Jadi (Siap Kirim Hari Ini)"}
              </p>
              <p className="mt-0.5 leading-relaxed">
                {isEn
                  ? "Portions already cooked & ready to send today. Automatically decreases when someone orders for today, or adjust manually with +/-."
                  : "Porsi matang yang sudah tersedia hari ini untuk kirim langsung/walk-in. Otomatis berkurang saat ada pesanan hari ini, atau atur manual lewat +/-."}
              </p>
            </div>
            <div className="rounded-xl bg-surface p-2.5">
              <p className="font-display font-semibold text-ink">
                {isEn
                  ? "2. Daily Cook Quota (Per Delivery Date)"
                  : "2. Kuota Masak / Hari (Per Tanggal Kirim)"}
              </p>
              <p className="mt-0.5 leading-relaxed">
                {isEn
                  ? "Max pre-order portions per delivery date (e.g. 50/day). Tracked separately per date—cancelling an order frees up that date's quota automatically. Set 0 to pause PO."
                  : "Batas maksimal porsi yang bisa dipesan di 1 tanggal pengiriman (misal 50 porsi/hari). Dihitung terpisah per tanggal & otomatis kembali jika pesanan dibatalkan. Isi 0 untuk tutup PO."}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative min-w-0 flex-1 sm:max-w-xs">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="text"
            inputMode="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isEn ? "Search product name..." : "Cari nama produk..."}
            className="w-full rounded-xl border border-border-subtle bg-surface-elevated py-2 pl-9 pr-8 text-xs text-ink placeholder:text-ink-muted/60 focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20 sm:text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={isEn ? "Clear search" : "Hapus pencarian"}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:bg-surface-muted"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:pb-0">
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-display text-xs font-semibold transition-colors",
                  active
                    ? "bg-yumm-pink text-white"
                    : "border border-border-subtle bg-surface-elevated text-ink-muted hover:text-ink"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.2 font-mono text-[10px] font-bold",
                    active ? "bg-white/20 text-white" : "bg-surface-muted text-ink-muted"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-surface-elevated p-6 text-center shadow-sm">
          <p className="text-xs text-ink-muted sm:text-sm">
            {isEn
              ? "No products match this filter."
              : "Tidak ada produk yang cocok dengan filter ini."}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="mt-2.5 text-xs font-semibold text-yumm-pink hover:underline dark:text-yumm-accent"
          >
            {isEn ? "Reset filter" : "Reset filter"}
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-2.5 md:hidden">
            {filtered.map((product) => (
              <ProductMobileCard
                key={product.id}
                product={product}
                usedToday={todayCapacities[product.id]?.usedQty ?? 0}
                onViewImage={() => openViewer(product)}
                onToggle={(next) =>
                  updateOptimistic({ id: product.id, isAvailable: next })
                }
              />
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated shadow-sm md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm">
                <thead className="bg-surface-muted">
                  <tr className="text-left text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                    <th className="px-4 py-3">{isEn ? "Product" : "Produk"}</th>
                    <th className="px-4 py-3">{isEn ? "Price" : "Harga"}</th>
                    <th className="px-4 py-3">
                      <span
                        title={
                          isEn
                            ? "Ready-to-deliver portions on hand today"
                            : "Porsi matang yang siap dikirim hari ini"
                        }
                      >
                        {isEn ? "Ready Stock" : "Stok Jadi"}
                      </span>
                    </th>
                    <th className="px-4 py-3">
                      <span
                        title={
                          isEn
                            ? "Max pre-order portions accepted per delivery date"
                            : "Maksimal porsi pre-order yang diterima per 1 tanggal kirim"
                        }
                      >
                        {isEn ? "Daily Cook Quota" : "Kuota Masak / Hari"}
                      </span>
                    </th>
                    <th className="px-4 py-3">Status</th>
                    <th className="w-16 px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((product) => {
                    const localized = getLocalizedProductText(product, locale);
                    return (
                    <tr
                      key={product.id}
                      className="border-t border-border-subtle transition-colors hover:bg-surface-muted/30"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {product.image_url ? (
                            <button
                              type="button"
                              onClick={() => openViewer(product)}
                              aria-label={
                                isEn
                                  ? `View ${localized.name} photo`
                                  : `Lihat gambar ${localized.name}`
                              }
                              className="group/thumb relative h-10 w-10 shrink-0 cursor-zoom-in overflow-hidden rounded-lg border border-border-subtle bg-surface-muted focus-visible:outline-2 focus-visible:outline-yumm-pink"
                            >
                              <Image
                                src={product.image_url}
                                alt={localized.name}
                                fill
                                sizes="40px"
                                className="object-cover transition-transform duration-200 group-hover/thumb:scale-105"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity group-hover/thumb:opacity-100"
                              >
                                <Expand size={12} />
                              </span>
                            </button>
                          ) : (
                            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface-muted">
                              <UtensilsCrossed
                                size={18}
                                className="text-ink-muted/40"
                              />
                            </div>
                          )}
                          <div className="min-w-0 max-w-[240px]">
                            <p className="truncate font-display font-semibold text-ink">
                              {localized.name}
                            </p>
                            {localized.description && (
                              <p className="mt-0.5 line-clamp-1 text-xs text-ink-muted">
                                {localized.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold tabular-nums text-ink">
                        Rp{Number(product.price).toLocaleString("id-ID")}
                      </td>
                      <td className="px-4 py-3">
                        <InlineStockEditor
                          productId={product.id}
                          currentStock={product.ready_stock}
                        />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <InlineCapacityEditor
                          productId={product.id}
                          dailyCapacity={product.daily_capacity}
                          usedToday={todayCapacities[product.id]?.usedQty ?? 0}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <AvailabilityToggle
                          productId={product.id}
                          isAvailable={Boolean(product.is_available)}
                          onOptimisticToggle={(next) =>
                            updateOptimistic({
                              id: product.id,
                              isAvailable: next,
                            })
                          }
                        />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <ProductModal
                          product={product}
                          trigger={
                            <button
                              type="button"
                              className="text-xs font-semibold text-yumm-pink underline-offset-4 hover:underline dark:text-yumm-accent"
                            >
                              Edit
                            </button>
                          }
                        />
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {viewerIndex !== null && viewableItems.length > 0 && (
        <ImageViewerModal
          items={viewableItems}
          initialIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </div>
  );
}

function ProductMobileCard({
  product,
  usedToday,
  onViewImage,
  onToggle,
}: {
  product: Product;
  usedToday: number;
  onViewImage: () => void;
  onToggle: (next: boolean) => void;
}) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const localized = getLocalizedProductText(product, locale);

  return (
    <div className="min-w-0 rounded-2xl border border-border-subtle bg-surface-elevated p-3.5 shadow-sm">
      <div className="flex items-start gap-3">
        {product.image_url ? (
          <button
            type="button"
            onClick={onViewImage}
            aria-label={
              isEn
                ? `View ${localized.name} photo`
                : `Lihat gambar ${localized.name}`
            }
            className="group/thumb relative h-14 w-14 shrink-0 cursor-zoom-in overflow-hidden rounded-xl border border-border-subtle bg-surface-muted"
          >
            <Image
              src={product.image_url}
              alt={localized.name}
              fill
              sizes="56px"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded bg-black/55 text-white"
            >
              <Expand size={9} />
            </span>
          </button>
        ) : (
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-surface-muted">
            <UtensilsCrossed size={20} className="text-ink-muted/40" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="min-w-0 flex-1 break-words font-display text-sm font-semibold leading-snug text-ink">
              {localized.name}
            </p>
            <AvailabilityToggle
              productId={product.id}
              isAvailable={Boolean(product.is_available)}
              onOptimisticToggle={onToggle}
            />
          </div>
          {localized.description && (
            <p className="mt-0.5 line-clamp-1 text-[11px] text-ink-muted">
              {localized.description}
            </p>
          )}
          <p className="mt-1 font-mono text-xs font-bold tabular-nums text-yumm-accent">
            Rp{Number(product.price).toLocaleString("id-ID")}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-2.5 border-t border-border-subtle pt-2.5">
        <div className="flex flex-wrap items-start gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
              {isEn ? "Ready Stock" : "Stok Jadi"}
            </p>
            <div className="mt-0.5">
              <InlineStockEditor
                productId={product.id}
                currentStock={product.ready_stock}
              />
            </div>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
              {isEn ? "Quota / Day" : "Kuota / Hari"}
            </p>
            <div className="mt-0.5">
              <InlineCapacityEditor
                productId={product.id}
                dailyCapacity={product.daily_capacity}
                usedToday={usedToday}
                compact
              />
            </div>
          </div>
        </div>

        <ProductModal
          product={product}
          trigger={
            <button
              type="button"
              className="mt-4 whitespace-nowrap rounded-xl border border-border-subtle px-3.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:border-yumm-pink hover:bg-yumm-pink/5 hover:text-yumm-pink dark:hover:text-yumm-accent"
            >
              Edit
            </button>
          }
        />
      </div>
    </div>
  );
}

function AvailabilityToggle({
  productId,
  isAvailable,
  onOptimisticToggle,
}: {
  productId: string;
  isAvailable: boolean;
  onOptimisticToggle: (next: boolean) => void;
}) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    const next = !isAvailable;
    startTransition(async () => {
      onOptimisticToggle(next);
      await toggleProductAvailability(productId, next);
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      title={
        isEn
          ? "Click to toggle product availability"
          : "Klik untuk aktif/nonaktifkan produk"
      }
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all active:scale-95 disabled:opacity-60",
        isAvailable
          ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
          : "bg-surface-muted text-ink-muted hover:text-ink"
      )}
    >
      {isPending && <Loader2 size={11} className="animate-spin" />}
      {isAvailable
        ? isEn
          ? "Active"
          : "Aktif"
        : isEn
          ? "Inactive"
          : "Nonaktif"}
    </button>
  );
}
