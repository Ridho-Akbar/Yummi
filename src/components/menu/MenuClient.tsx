"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Minus,
  MoveHorizontal,
  Plus,
  Search,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { MenuProduct } from "@/features/orders/queries";
import { toDateString } from "@/lib/calendar";

type FilterType = "all" | "ready" | "cheap" | "habis";
type MobileViewMode = "scroll" | "grid";

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "all", label: "Semua Menu" },
  { id: "ready", label: "Siap Antar" },
  { id: "cheap", label: "Paling Terjangkau" },
  { id: "habis", label: "Stok Habis" },
];

export function MenuClient({ products }: { products: MenuProduct[] }) {
  const router = useRouter();
  const railRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [mobileView, setMobileView] = useState<MobileViewMode>("scroll");
  const [cart, setCart] = useState<Record<string, number>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q));
      if (!matchSearch) return false;

      if (filter === "ready") return p.ready_stock > 0;
      if (filter === "habis") return p.ready_stock <= 0;
      return true;
    });

    list.sort((a, b) => {
      if (filter === "cheap") {
        if (a.ready_stock > 0 && b.ready_stock <= 0) return -1;
        if (a.ready_stock <= 0 && b.ready_stock > 0) return 1;
        return Number(a.price) - Number(b.price);
      }
      if (a.ready_stock > 0 && b.ready_stock <= 0) return -1;
      if (a.ready_stock <= 0 && b.ready_stock > 0) return 1;
      return a.name.localeCompare(b.name);
    });

    return list;
  }, [products, search, filter]);

  const productMap = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products]
  );

  function updateCart(id: string, delta: number, maxStock: number) {
    setCart((prev) => {
      const current = prev[id] ?? 0;
      let next = current + delta;
      if (next > maxStock) next = maxStock;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  }

  function scrollRail(direction: "left" | "right") {
    if (!railRef.current) return;
    const offset = direction === "left" ? -220 : 220;
    railRef.current.scrollBy({ left: offset, behavior: "smooth" });
  }

  const cartItems = useMemo(() => Object.entries(cart), [cart]);
  const totalItems = useMemo(
    () => cartItems.reduce((sum, [, qty]) => sum + qty, 0),
    [cartItems]
  );
  const totalPrice = useMemo(
    () =>
      cartItems.reduce((sum, [id, qty]) => {
        const p = productMap.get(id);
        return sum + (p ? Number(p.price) * qty : 0);
      }, 0),
    [cartItems, productMap]
  );

  function handleCheckout() {
    if (cartItems.length === 0) return;
    const today = toDateString(new Date());
    const query = cartItems.map(([id, qty]) => `${id}:${qty}`).join(",");
    router.push(`/order?date=${today}&items=${query}`);
  }

  return (
    <div className="space-y-5 sm:space-y-7">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={cn(
                "h-9 shrink-0 whitespace-nowrap rounded-xl px-3.5 font-display text-xs font-semibold transition-colors sm:h-10 sm:px-4 sm:text-sm",
                filter === f.id
                  ? "bg-yumm-pink text-white"
                  : "border border-border-subtle bg-surface-elevated text-ink-muted hover:bg-surface-muted hover:text-ink"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Cari lauk, nasi, atau paket..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-xl border border-border-subtle bg-surface-elevated pl-9 pr-4 text-xs text-ink outline-none placeholder:text-ink-muted/70 focus:border-yumm-pink focus:ring-2 focus:ring-yumm-pink/20 sm:h-10 sm:pl-10 sm:text-sm"
          />
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-2.5 text-ink-muted sm:left-3.5 sm:top-3"
          />
        </div>
      </div>

      {/* Mobile Scroll Hint & Layout Switcher */}
      {filtered.length > 0 && (
        <div className="flex items-center justify-between gap-2 sm:hidden">
          <p className="text-[11px] font-medium text-ink-muted">
            {filtered.length} menu{" "}
            {mobileView === "scroll" ? "· Geser ke samping" : ""}
          </p>

          <div className="flex items-center gap-1.5">
            {mobileView === "scroll" && filtered.length > 1 && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => scrollRail("left")}
                  aria-label="Geser menu ke kiri"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-ink-muted active:bg-surface-muted"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail("right")}
                  aria-label="Geser menu ke kanan"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-ink-muted active:bg-surface-muted"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )}

            <div className="inline-flex rounded-lg border border-border-subtle bg-surface-elevated p-0.5">
              <button
                type="button"
                onClick={() => setMobileView("scroll")}
                aria-label="Tampilan geser horizontal"
                className={cn(
                  "flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors",
                  mobileView === "scroll"
                    ? "bg-yumm-pink text-white"
                    : "text-ink-muted"
                )}
              >
                <MoveHorizontal size={12} />
                Geser
              </button>
              <button
                type="button"
                onClick={() => setMobileView("grid")}
                aria-label="Tampilan grid"
                className={cn(
                  "flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors",
                  mobileView === "grid"
                    ? "bg-yumm-pink text-white"
                    : "text-ink-muted"
                )}
              >
                <LayoutGrid size={12} />
                Grid
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Shelf (Horizontal Scroll on Mobile) / Grid (Desktop & Grid toggle) */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-subtle bg-surface-elevated py-10 text-center sm:py-14">
          <p className="font-display text-base font-bold text-ink sm:text-lg">
            Menu tidak ditemukan
          </p>
          <p className="mt-1 px-4 text-xs text-ink-muted sm:text-sm">
            Coba ubah kata kunci pencarian atau pilih filter lain.
          </p>
        </div>
      ) : (
        <div
          ref={railRef}
          className={cn(
            mobileView === "scroll"
              ? "no-scrollbar -mx-4 flex snap-x snap-mandatory flex-nowrap gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-4"
              : "grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4"
          )}
        >
          {filtered.map((p) => {
            const isOut = p.ready_stock <= 0;
            const qtyInCart = cart[p.id] ?? 0;

            return (
              <article
                key={p.id}
                className={cn(
                  "group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated transition-all duration-200",
                  mobileView === "scroll" && "w-[196px] shrink-0 snap-start sm:w-auto",
                  isOut
                    ? "opacity-75"
                    : "hover:-translate-y-0.5 hover:border-yumm-pink/40 hover:shadow-md"
                )}
              >
                <div className="relative h-28 w-full overflow-hidden bg-surface-muted sm:h-auto sm:aspect-[4/3]">
                  {p.image_url ? (
                    <Image
                      src={p.image_url}
                      alt={p.name}
                      fill
                      sizes="(max-width: 640px) 200px, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-ink-muted/50">
                      <UtensilsCrossed size={26} strokeWidth={1.5} />
                    </div>
                  )}

                  {p.badge && !isOut && (
                    <span
                      className={cn(
                        "absolute left-2 top-2 rounded-md px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide text-white shadow-sm sm:left-3 sm:top-3 sm:rounded-lg sm:px-2.5 sm:py-1 sm:text-[10px]",
                        p.badge === "terlaris" && "bg-yumm-pink",
                        p.badge === "best_seller" && "bg-amber-600",
                        p.badge === "terbaru" && "bg-emerald-600"
                      )}
                    >
                      {p.badge === "terlaris"
                        ? "Terlaris"
                        : p.badge === "best_seller"
                        ? "Favorit"
                        : "Menu Baru"}
                    </span>
                  )}

                  {isOut && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 px-2 backdrop-blur-[1px]">
                      <span className="rounded-md bg-ink px-2 py-0.5 text-center font-mono text-[10px] font-bold tracking-wider text-surface sm:rounded-lg sm:px-3 sm:py-1 sm:text-xs">
                        STOK HABIS
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
                  <h2 className="line-clamp-1 break-words font-display text-[13px] font-bold text-ink sm:text-base">
                    {p.name}
                  </h2>

                  {p.description && (
                    <p className="mt-1 line-clamp-2 break-words text-[11px] leading-snug text-ink-muted sm:text-xs sm:leading-relaxed">
                      {p.description}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-1 sm:mt-3 sm:gap-2">
                    <p className="font-mono text-xs font-semibold tabular-nums text-yumm-pink dark:text-[#F07A56] sm:text-base">
                      Rp{Number(p.price).toLocaleString("id-ID")}
                    </p>
                    <p className="truncate font-mono text-[10px] tabular-nums text-ink-muted sm:text-[11px]">
                      {isOut ? "Pre-order" : `Stok ${p.ready_stock}`}
                    </p>
                  </div>

                  <div className="mt-auto pt-2.5 sm:pt-3.5">
                    {isOut ? (
                      <button
                        type="button"
                        onClick={() => router.push(`/order?product=${p.id}`)}
                        className="h-8 w-full truncate rounded-xl border border-border-subtle bg-surface-muted px-2 font-display text-[11px] font-semibold text-ink transition-colors hover:border-yumm-pink/40 hover:text-yumm-pink dark:hover:text-[#F07A56] sm:h-10 sm:text-xs"
                      >
                        Pre-Order
                      </button>
                    ) : qtyInCart > 0 ? (
                      <div className="flex h-8 items-center justify-between rounded-xl border border-yumm-pink/30 bg-yumm-pink/10 px-1.5 sm:h-10 sm:px-2">
                        <button
                          type="button"
                          onClick={() => updateCart(p.id, -1, p.ready_stock)}
                          aria-label={`Kurangi ${p.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-lg bg-surface-elevated text-ink shadow-xs transition-colors hover:bg-yumm-pink hover:text-white sm:h-7 sm:w-7"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-mono text-xs font-bold tabular-nums text-ink sm:text-sm">
                          {qtyInCart}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCart(p.id, 1, p.ready_stock)}
                          aria-label={`Tambah ${p.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-lg bg-surface-elevated text-ink shadow-xs transition-colors hover:bg-yumm-pink hover:text-white sm:h-7 sm:w-7"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => updateCart(p.id, 1, p.ready_stock)}
                        className="flex h-8 w-full items-center justify-center gap-1.5 rounded-xl bg-yumm-pink/12 px-2 font-display text-[11px] font-semibold text-yumm-pink transition-colors hover:bg-yumm-pink hover:text-white dark:bg-yumm-pink/20 dark:text-[#F07A56] dark:hover:bg-yumm-pink dark:hover:text-white sm:h-10 sm:gap-2 sm:text-xs"
                      >
                        <ShoppingBag size={13} strokeWidth={2.2} />
                        <span>Tambah</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Compact Sticky Checkout Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-3 left-0 right-0 z-50 flex justify-center px-3 sm:bottom-4 sm:px-4">
          <button
            type="button"
            onClick={handleCheckout}
            className="flex w-full max-w-lg items-center justify-between gap-3 rounded-2xl border border-white/15 bg-yumm-pink px-4 py-2.5 text-white shadow-xl transition-transform hover:scale-[1.01] active:scale-[0.99] sm:px-5 sm:py-3"
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15 sm:h-9 sm:w-9">
                <ShoppingBag size={15} />
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 font-mono text-[10px] font-bold tabular-nums text-yumm-pink sm:h-5 sm:min-w-5">
                  {totalItems}
                </span>
              </div>
              <div className="min-w-0 text-left">
                <p className="text-[10px] font-medium text-white/85 sm:text-[11px]">
                  Total Sementara
                </p>
                <p className="truncate font-mono text-sm font-bold tabular-nums sm:text-base">
                  Rp{totalPrice.toLocaleString("id-ID")}
                </p>
              </div>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-xl bg-white px-3 py-1.5 font-display text-xs font-bold text-yumm-pink sm:px-4 sm:py-2 sm:text-sm">
              Lanjut Pesan →
            </span>
          </button>
        </div>
      )}
    </div>
  );
}