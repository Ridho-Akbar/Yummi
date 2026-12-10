"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  LayoutGrid,
  Loader2,
  Minus,
  MoveHorizontal,
  Plus,
  Search,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { MenuProduct } from "@/features/orders/queries";
import { getWibTodayString } from "@/lib/calendar";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getLocalizedProductText } from "@/features/products/translations";
import {
  ImageViewerModal,
  type ImageViewerItem,
} from "@/components/ui/ImageViewerModal";

type FilterType = "all" | "ready" | "cheap" | "habis";
type MobileViewMode = "scroll" | "grid";

export function MenuClient({ products }: { products: MenuProduct[] }) {
  const router = useRouter();
  const railRef = useRef<HTMLDivElement>(null);
  const { dict, locale } = useLanguage();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [mobileView, setMobileView] = useState<MobileViewMode>("scroll");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isPending, startTransition] = useTransition();
  const [pendingNav, setPendingNav] = useState<string | null>(null);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const filters: { id: FilterType; label: string }[] = [
    { id: "all", label: dict.menu.filters.all },
    { id: "ready", label: dict.menu.filters.ready },
    { id: "cheap", label: dict.menu.filters.cheap },
    { id: "habis", label: dict.menu.filters.habis },
  ];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      const localized = getLocalizedProductText(p, locale);
      const matchSearch =
        !q ||
        localized.name.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        (localized.description &&
          localized.description.toLowerCase().includes(q)) ||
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
      const aName = getLocalizedProductText(a, locale).name;
      const bName = getLocalizedProductText(b, locale).name;
      return aName.localeCompare(bName);
    });

    return list;
  }, [products, search, filter, locale]);

  const productMap = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products]
  );

  const viewableItems = useMemo<ImageViewerItem[]>(
    () =>
      filtered
        .filter((p): p is MenuProduct & { image_url: string } =>
          Boolean(p.image_url)
        )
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

  function openProductViewer(product: MenuProduct) {
    if (!product.image_url) return;
    const localized = getLocalizedProductText(product, locale);
    const idx = viewableItems.findIndex(
      (item) =>
        item.src === product.image_url && item.title === localized.name
    );
    setViewerIndex(idx >= 0 ? idx : 0);
  }

  function updateCart(id: string, delta: number, maxStock: number) {
    const product = productMap.get(id);
    const minQty = product?.min_order_qty ?? 1;

    setCart((prev) => {
      const current = prev[id] ?? 0;
      let next: number;
      if (current === 0 && delta > 0) {
        next = Math.max(delta, minQty);
      } else {
        next = current + delta;
        if (delta < 0 && next < minQty) {
          next = 0;
        }
      }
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
    const offset = direction === "left" ? -180 : 180;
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
    const today = getWibTodayString();
    const query = cartItems.map(([id, qty]) => `${id}:${qty}`).join(",");
    setPendingNav("checkout");
    startTransition(() => {
      router.push(`/order?date=${today}&items=${query}`);
    });
  }

  function handlePreOrder(productId: string) {
    setPendingNav(`preorder:${productId}`);
    startTransition(() => {
      router.push(`/order?product=${productId}`);
    });
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {filters.map((f) => (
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
            placeholder={dict.menu.searchPlaceholder}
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

      {filtered.length > 0 && (
        <div className="flex items-center justify-between gap-2 sm:hidden">
          <p className="text-[11px] font-medium text-ink-muted">
            {filtered.length} {dict.menu.itemsCount}{" "}
            {mobileView === "scroll" ? `· ${dict.menu.swipeHint}` : ""}
          </p>

          <div className="flex items-center gap-1.5">
            {mobileView === "scroll" && filtered.length > 1 && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => scrollRail("left")}
                  aria-label="Scroll left"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-ink-muted active:bg-surface-muted"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail("right")}
                  aria-label="Scroll right"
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
                className={cn(
                  "flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors",
                  mobileView === "scroll"
                    ? "bg-yumm-pink text-white"
                    : "text-ink-muted"
                )}
              >
                <MoveHorizontal size={12} />
                {dict.menu.viewScroll}
              </button>
              <button
                type="button"
                onClick={() => setMobileView("grid")}
                className={cn(
                  "flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors",
                  mobileView === "grid"
                    ? "bg-yumm-pink text-white"
                    : "text-ink-muted"
                )}
              >
                <LayoutGrid size={12} />
                {dict.menu.viewGrid}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Uniform Compact Cards across Mobile Scroll/Grid, Tablet (3-4 cols), Desktop (6 cols in lg) */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-subtle bg-surface-elevated py-10 text-center sm:py-14">
          <p className="font-display text-base font-bold text-ink sm:text-lg">
            {dict.menu.emptyTitle}
          </p>
          <p className="mt-1 px-4 text-xs text-ink-muted sm:text-sm">
            {dict.menu.emptySubtitle}
          </p>
        </div>
      ) : (
        <div
          ref={railRef}
          className={cn(
            mobileView === "scroll"
              ? "no-scrollbar -mx-4 flex snap-x snap-mandatory flex-nowrap gap-2.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-4 lg:grid-cols-6"
              : "grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-6"
          )}
        >
          {filtered.map((p) => {
            const isOut = p.ready_stock <= 0;
            const qtyInCart = cart[p.id] ?? 0;
            const localized = getLocalizedProductText(p, locale);

            return (
              <article
                key={p.id}
                className={cn(
                  "group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated transition-all duration-200",
                  mobileView === "scroll" && "w-[154px] shrink-0 snap-start sm:w-auto",
                  isOut
                    ? "opacity-75"
                    : "hover:-translate-y-0.5 hover:border-yumm-pink/40 hover:shadow-md"
                )}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                  {p.image_url ? (
                    <button
                      type="button"
                      onClick={() => openProductViewer(p)}
                      aria-label={
                        locale === "id"
                          ? `Lihat gambar ${localized.name}`
                          : `View ${localized.name} photo`
                      }
                      className="group/img relative block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-yumm-pink"
                    >
                      <Image
                        src={p.image_url}
                        alt={localized.name}
                        fill
                        sizes="(max-width: 640px) 160px, (max-width: 1024px) 25vw, 180px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1.5 right-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-lg bg-black/55 text-white backdrop-blur-[2px] transition-opacity sm:opacity-0 sm:group-hover/img:opacity-100"
                      >
                        <Expand size={11} strokeWidth={2.3} />
                      </span>
                    </button>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-ink-muted/50">
                      <UtensilsCrossed size={22} strokeWidth={1.5} />
                    </div>
                  )}

                  {p.badge && !isOut && (
                    <span
                      className={cn(
                        "pointer-events-none absolute left-1.5 top-1.5 rounded-md px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide text-white shadow-xs",
                        p.badge === "terlaris" && "bg-yumm-pink",
                        p.badge === "best_seller" && "bg-amber-600",
                        p.badge === "terbaru" && "bg-emerald-600"
                      )}
                    >
                      {p.badge === "terlaris"
                        ? dict.menu.badges.terlaris
                        : p.badge === "best_seller"
                        ? dict.menu.badges.best_seller
                        : dict.menu.badges.terbaru}
                    </span>
                  )}

                  {isOut && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#121110]/65 px-2 backdrop-blur-[1px]">
                      <span className="rounded-md bg-white px-2 py-0.5 text-center font-mono text-[9px] font-bold tracking-wider text-[#1B1917]">
                        {dict.menu.soldOutBadge}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col p-2.5">
                  <h2 className="line-clamp-1 break-words font-display text-[13px] font-bold leading-snug text-ink">
                    {localized.name}
                  </h2>

                  {localized.description ? (
                    <p className="mt-0.5 line-clamp-2 break-words text-[11px] leading-snug text-ink-muted">
                      {localized.description}
                    </p>
                  ) : (
                    <p className="mt-0.5 text-[11px] text-ink-muted/70">
                      {dict.hero.imageBadge}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-1">
                    <p className="font-mono text-xs font-bold tabular-nums text-yumm-accent">
                      Rp{Number(p.price).toLocaleString("id-ID")}
                    </p>
                    <p className="truncate font-mono text-[10px] tabular-nums text-ink-muted">
                      {isOut
                        ? dict.menu.preOrderLabel
                        : `${dict.menu.stockLabel} ${p.ready_stock}`}
                    </p>
                  </div>

                  <div className="mt-auto pt-2">
                    {isOut ? (
                      p.daily_capacity > 0 ? (
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => handlePreOrder(p.id)}
                          className="flex h-8 w-full items-center justify-center gap-1.5 truncate rounded-lg border border-border-subtle bg-surface-muted px-2 font-display text-[11px] font-semibold text-ink transition-colors hover:border-yumm-pink/40 hover:text-yumm-pink disabled:opacity-60 dark:hover:text-yumm-accent"
                        >
                          {isPending && pendingNav === `preorder:${p.id}` && (
                            <Loader2 size={11} className="shrink-0 animate-spin" />
                          )}
                          <span className="truncate">{dict.menu.preOrderLabel}</span>
                        </button>
                      ) : (
                        <span className="flex h-8 w-full items-center justify-center rounded-lg border border-border-subtle bg-surface-muted/60 px-2 font-display text-[11px] font-semibold text-ink-muted">
                          {locale === "id" ? "PO Tutup" : "PO Closed"}
                        </span>
                      )
                    ) : qtyInCart > 0 ? (
                      <div className="flex h-8 items-center justify-between rounded-lg border border-yumm-pink/30 bg-yumm-pink/10 px-1.5">
                        <button
                          type="button"
                          onClick={() => updateCart(p.id, -1, p.ready_stock)}
                          aria-label={`Remove ${localized.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-elevated text-ink shadow-xs transition-colors hover:bg-yumm-pink hover:text-white"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="font-mono text-xs font-bold tabular-nums text-ink">
                          {qtyInCart}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCart(p.id, 1, p.ready_stock)}
                          aria-label={`Add ${localized.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-elevated text-ink shadow-xs transition-colors hover:bg-yumm-pink hover:text-white"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => updateCart(p.id, 1, p.ready_stock)}
                        className="flex h-8 w-full items-center justify-center gap-1 rounded-lg bg-yumm-pink/12 px-2 font-display text-[11px] font-semibold text-yumm-pink transition-colors hover:bg-yumm-pink hover:text-white dark:bg-yumm-pink/20 dark:text-yumm-accent dark:hover:bg-yumm-pink dark:hover:text-white"
                      >
                        <ShoppingBag size={12} strokeWidth={2.2} />
                        <span>{dict.menu.add}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {totalItems > 0 && (
        <div className="fixed bottom-3 left-0 right-0 z-50 flex justify-center px-3 sm:bottom-4 sm:px-4">
          <button
            type="button"
            disabled={isPending}
            onClick={handleCheckout}
            className="flex w-full max-w-lg items-center justify-between gap-3 rounded-2xl border border-white/15 bg-yumm-pink px-4 py-2.5 text-white shadow-xl transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-80 sm:px-5 sm:py-3"
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15 sm:h-9 sm:w-9">
                {isPending && pendingNav === "checkout" ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <ShoppingBag size={15} />
                )}
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 font-mono text-[10px] font-bold tabular-nums text-yumm-pink sm:h-5 sm:min-w-5">
                  {totalItems}
                </span>
              </div>
              <div className="min-w-0 text-left">
                <p className="text-[10px] font-medium text-white/85 sm:text-[11px]">
                  {dict.menu.tempTotal}
                </p>
                <p className="truncate font-mono text-sm font-bold tabular-nums sm:text-base">
                  Rp{totalPrice.toLocaleString("id-ID")}
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-3 py-1.5 font-display text-xs font-bold text-yumm-pink sm:px-4 sm:py-2 sm:text-sm">
              {isPending && pendingNav === "checkout" && (
                <Loader2 size={12} className="animate-spin" />
              )}
              {isPending && pendingNav === "checkout"
                ? locale === "id"
                  ? "Memuat..."
                  : "Loading..."
                : dict.menu.proceedOrder}
            </span>
          </button>
        </div>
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