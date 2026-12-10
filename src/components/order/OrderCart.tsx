"use client";

import { Loader2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import type { OrderItemInput } from "@/features/orders/schema";
import type { Product } from "@/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getLocalizedProductText } from "@/features/products/translations";

interface CartProps {
  items: OrderItemInput[];
  total: number;
  itemCount: number;
  error?: string;
  products: Product[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
}

export function DesktopCart({
  items,
  total,
  itemCount,
  error,
  products,
  onUpdateQty,
  onRemove,
}: CartProps) {
  const { locale } = useLanguage();
  const isId = locale === "id";

  return (
    <div className="min-w-0 rounded-2xl border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
      <div className="mb-3.5 flex items-center justify-between gap-2 sm:mb-4">
        <div className="flex min-w-0 items-center gap-2">
          <ShoppingBag
            size={ICON_SIZE.md}
            className="shrink-0 text-yumm-accent"
            strokeWidth={2.2}
          />
          <h2 className="truncate font-display text-sm font-bold text-ink sm:text-base">
            {isId ? "Keranjang Pesanan" : "Order Cart"}
          </h2>
        </div>
        {itemCount > 0 && (
          <span className="shrink-0 rounded-lg bg-yumm-pink/12 px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums text-yumm-pink sm:text-xs dark:text-yumm-accent">
            {itemCount}
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <div className="py-5 text-center sm:py-6">
          <p className="text-xs text-ink-muted sm:text-sm">
            {isId ? "Keranjang masih kosong." : "Your cart is empty."}
          </p>
          <p className="mt-1 text-[11px] text-ink-muted/75 sm:text-xs">
            {isId
              ? "Klik hidangan di sebelah kiri untuk menambahkan."
              : "Tap dishes on the left to add them to your order."}
          </p>
        </div>
      ) : (
        <>
          <CartItemList
            items={items}
            products={products}
            onUpdateQty={onUpdateQty}
            onRemove={onRemove}
          />

          <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3.5 sm:pt-4">
            <span className="font-display text-xs font-semibold text-ink-muted sm:text-sm">
              Total
            </span>
            <span className="font-mono text-lg font-bold tabular-nums text-yumm-pink sm:text-xl dark:text-yumm-accent">
              Rp{total.toLocaleString("id-ID")}
            </span>
          </div>

          {error && (
            <div className="mt-3.5 break-words rounded-xl border border-yumm-coral/35 bg-yumm-coral/10 px-3.5 py-2.5 text-xs text-yumm-coral sm:mt-4 sm:px-4 sm:py-3">
              {error}
            </div>
          )}

          <div className="mt-3.5 sm:mt-4">
            <SubmitButton />
          </div>
        </>
      )}
    </div>
  );
}

interface MobileCartProps extends CartProps {
  expanded: boolean;
  onToggle: () => void;
}

export function MobileCart({
  items,
  total,
  itemCount,
  error,
  expanded,
  products,
  onToggle,
  onUpdateQty,
  onRemove,
}: MobileCartProps) {
  const { locale, dict } = useLanguage();
  const isId = locale === "id";

  return (
    <>
      {expanded && (
        <div
          className="fixed inset-0 z-40 bg-[#1B1917]/55 backdrop-blur-md dark:bg-[#0D0C0B]/75 lg:hidden"
          onClick={onToggle}
        />
      )}

      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
        <div className="mx-3 mb-2.5 rounded-2xl border border-border-subtle bg-surface-elevated shadow-2xl">
          <button
            type="button"
            onClick={onToggle}
            className="flex w-full items-center justify-between gap-2.5 px-3.5 py-2.5"
            aria-expanded={expanded}
            aria-label={
              expanded
                ? isId
                  ? "Tutup keranjang"
                  : "Close cart"
                : isId
                ? "Buka keranjang"
                : "Open cart"
            }
          >
            <div className="flex min-w-0 items-center gap-2">
              <div className="relative shrink-0">
                <ShoppingBag
                  size={18}
                  className="text-yumm-accent"
                  strokeWidth={2.2}
                />
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-yumm-pink px-1 font-mono text-[10px] font-bold tabular-nums text-white">
                  {itemCount}
                </span>
              </div>
              <span className="truncate font-display text-xs font-semibold text-ink sm:text-sm">
                {itemCount} {dict.common.portions}
              </span>
            </div>

            <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-yumm-pink sm:text-base dark:text-yumm-accent">
              Rp{total.toLocaleString("id-ID")}
            </span>
          </button>

          <div
            className={cn(
              "overflow-hidden transition-[max-height] duration-300 ease-out",
              expanded ? "max-h-[70vh]" : "max-h-0"
            )}
          >
            <div className="scrollbar-yumm max-h-[60vh] space-y-2 overflow-y-auto border-t border-border-subtle px-3.5 py-3">
              <CartItemList
                items={items}
                products={products}
                onUpdateQty={onUpdateQty}
                onRemove={removeHandler(onRemove)}
              />

              <div className="flex items-center justify-between border-t border-border-subtle pt-2.5">
                <span className="font-display text-xs font-semibold text-ink-muted">
                  Total
                </span>
                <span className="font-mono text-base font-bold tabular-nums text-yumm-pink sm:text-lg dark:text-yumm-accent">
                  Rp{total.toLocaleString("id-ID")}
                </span>
              </div>

              {error && (
                <div className="break-words rounded-xl border border-yumm-coral/35 bg-yumm-coral/10 px-3 py-2 text-xs text-yumm-coral">
                  {error}
                </div>
              )}

              <div className="pt-1">
                <SubmitButton />
              </div>

              <div className="h-[env(safe-area-inset-bottom)]" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function removeHandler(fn: (id: string) => void) {
  return fn;
}

interface CartItemListProps {
  items: OrderItemInput[];
  products: Product[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
}

function CartItemList({
  items,
  products,
  onUpdateQty,
  onRemove,
}: CartItemListProps) {
  const { locale } = useLanguage();
  return (
    <div className="space-y-1.5 sm:space-y-2">
      {items.map((item) => {
        const product = products.find((p) => p.id === item.productId);
        const minQty = product?.min_order_qty ?? 1;
        const atMinimum = item.qty <= minQty;
        const displayName = product
          ? getLocalizedProductText(product, locale).name
          : item.name;

        return (
          <div
            key={item.productId}
            className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-surface px-2.5 py-2 sm:gap-3 sm:px-3 sm:py-2.5"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-xs font-semibold text-ink sm:text-sm">
                {displayName}
              </p>
              <p className="font-mono text-[11px] tabular-nums text-ink-muted sm:text-xs">
                Rp{item.price.toLocaleString("id-ID")}
                {minQty > 1 && (
                  <span className="ml-1 font-body text-yumm-coral">
                    · min {minQty}
                  </span>
                )}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => onUpdateQty(item.productId, -1)}
                disabled={atMinimum}
                aria-label="Decrease quantity"
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg bg-surface-muted text-ink sm:h-8 sm:w-8",
                  "transition-colors hover:bg-border-subtle active:scale-95",
                  "disabled:cursor-not-allowed disabled:opacity-40"
                )}
              >
                <Minus size={13} strokeWidth={2.5} />
              </button>
              <span className="w-6 text-center font-mono text-xs font-bold tabular-nums text-ink sm:w-7 sm:text-sm">
                {item.qty}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(item.productId, 1)}
                aria-label="Increase quantity"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-yumm-pink text-white transition-colors hover:bg-yumm-hover active:scale-95 sm:h-8 sm:w-8 "
              >
                <Plus size={13} strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={() => onRemove(item.productId)}
                aria-label={`Remove ${displayName}`}
                className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-yumm-coral/15 hover:text-yumm-coral active:scale-95 sm:ml-1 sm:h-8 sm:w-8"
              >
                <Trash2 size={14} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  const { dict } = useLanguage();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-yumm-pink px-5 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-yumm-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:px-6 sm:py-3 sm:text-sm "
    >
      {pending && (
        <Loader2 size={15} className="shrink-0 animate-spin" strokeWidth={2.4} />
      )}
      {pending ? dict.order.submitting : dict.order.submitOrder}
    </button>
  );
}