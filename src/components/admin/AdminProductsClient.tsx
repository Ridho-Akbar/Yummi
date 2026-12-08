"use client";

import Image from "next/image";
import { useMemo, useOptimistic, useState, useTransition } from "react";
import { Loader2, Search, UtensilsCrossed, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ProductModal } from "./ProductModal";
import { InlineStockEditor } from "./InlineStockEditor";
import { toggleProductAvailability } from "@/features/products/actions";
import type { Product } from "@/types";

type ProductFilter = "all" | "active" | "low_stock" | "inactive";

interface AdminProductsClientProps {
  products: Product[];
}

export function AdminProductsClient({ products }: AdminProductsClientProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ProductFilter>("all");
  const [optimisticProducts, updateOptimistic] = useOptimistic(
    products,
    (state: Product[], update: { id: string; isAvailable: boolean }) =>
      state.map((p) =>
        p.id === update.id ? { ...p, is_available: update.isAvailable } : p
      )
  );

  const counts = useMemo(() => {
    let active = 0;
    let lowStock = 0;
    let inactive = 0;
    for (const p of optimisticProducts) {
      if (p.is_available) active++;
      else inactive++;
      if (p.ready_stock < 3 || p.daily_capacity < 5) lowStock++;
    }
    return {
      all: optimisticProducts.length,
      active,
      low_stock: lowStock,
      inactive,
    };
  }, [optimisticProducts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return optimisticProducts.filter((p) => {
      if (filter === "active" && !p.is_available) return false;
      if (filter === "inactive" && p.is_available) return false;
      if (filter === "low_stock" && p.ready_stock >= 3 && p.daily_capacity >= 5)
        return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.description?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [optimisticProducts, filter, query]);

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
            className="mt-2.5 text-xs font-semibold text-yumm-pink hover:underline dark:text-[#F07A56]"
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
                onToggle={(next) =>
                  updateOptimistic({ id: product.id, isAvailable: next })
                }
              />
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated shadow-sm md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-sm">
                <thead className="bg-surface-muted">
                  <tr className="text-left text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                    <th className="px-4 py-3">{isEn ? "Product" : "Produk"}</th>
                    <th className="px-4 py-3">{isEn ? "Price" : "Harga"}</th>
                    <th className="px-4 py-3">{isEn ? "Ready Stock" : "Stok Jadi"}</th>
                    <th className="px-4 py-3">{isEn ? "Max Pre-Order" : "Max Pre-Order"}</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="w-16 px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((product) => (
                    <tr
                      key={product.id}
                      className="border-t border-border-subtle transition-colors hover:bg-surface-muted/30"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-border-subtle bg-surface-muted">
                            {product.image_url ? (
                              <Image
                                src={product.image_url}
                                alt={product.name}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center">
                                <UtensilsCrossed
                                  size={18}
                                  className="text-ink-muted/40"
                                />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 max-w-[240px]">
                            <p className="truncate font-display font-semibold text-ink">
                              {product.name}
                            </p>
                            {product.description && (
                              <p className="mt-0.5 line-clamp-1 text-xs text-ink-muted">
                                {product.description}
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
                        <span
                          className={cn(
                            "font-display font-semibold",
                            product.daily_capacity < 5
                              ? "text-yumm-coral"
                              : "text-ink"
                          )}
                        >
                          {product.daily_capacity} / {isEn ? "day" : "hari"}
                        </span>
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
                              className="text-xs font-semibold text-yumm-pink underline-offset-4 hover:underline dark:text-[#F07A56]"
                            >
                              Edit
                            </button>
                          }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ProductMobileCard({
  product,
  onToggle,
}: {
  product: Product;
  onToggle: (next: boolean) => void;
}) {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  return (
    <div className="min-w-0 rounded-2xl border border-border-subtle bg-surface-elevated p-3.5 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-surface-muted">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              sizes="56px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <UtensilsCrossed size={20} className="text-ink-muted/40" />
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="min-w-0 flex-1 break-words font-display text-sm font-semibold leading-snug text-ink">
              {product.name}
            </p>
            <AvailabilityToggle
              productId={product.id}
              isAvailable={Boolean(product.is_available)}
              onOptimisticToggle={onToggle}
            />
          </div>
          {product.description && (
            <p className="mt-0.5 line-clamp-1 text-[11px] text-ink-muted">
              {product.description}
            </p>
          )}
          <p className="mt-1 font-mono text-xs font-bold tabular-nums text-yumm-pink dark:text-[#F07A56]">
            Rp{Number(product.price).toLocaleString("id-ID")}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-border-subtle pt-2.5">
        <div className="flex items-center gap-3">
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
              Pre-Order
            </p>
            <p
              className={cn(
                "mt-1 font-display text-xs font-semibold",
                product.daily_capacity < 5 ? "text-yumm-coral" : "text-ink"
              )}
            >
              {product.daily_capacity}/{isEn ? "day" : "hr"}
            </p>
          </div>
        </div>

        <ProductModal
          product={product}
          trigger={
            <button
              type="button"
              className="whitespace-nowrap rounded-xl border border-border-subtle px-3.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:border-yumm-pink hover:bg-yumm-pink/5 hover:text-yumm-pink dark:hover:text-[#F07A56]"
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
