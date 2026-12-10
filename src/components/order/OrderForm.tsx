"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Check, Expand, Plus, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";
import { DesktopCart, MobileCart } from "./OrderCart";
import { createOrder, type CreateOrderState } from "@/features/orders/actions";
import type { OrderItemInput } from "@/features/orders/schema";
import type { Product } from "@/types";
import type { ProductCapacity } from "@/features/orders/queries";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getLocalizedProductText } from "@/features/products/translations";
import {
  ImageViewerModal,
  type ImageViewerItem,
} from "@/components/ui/ImageViewerModal";

interface OrderFormProps {
  products: Product[];
  initialDate: string;
  initialProductId?: string;
  initialItems?: { productId: string; qty: number }[];
  isLoggedIn: boolean;
  initialCapacities: Record<string, ProductCapacity>;
  minDate?: string;
  maxDate?: string;
}

interface FormFields {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  note: string;
  orderDate: string;
  accessPassword: string;
}

const initialState: CreateOrderState = {};

function buildInitialItems(
  products: Product[],
  urlItems?: { productId: string; qty: number }[],
  initialProductId?: string,
  initialCapacities?: Record<string, ProductCapacity>
): OrderItemInput[] {
  if (urlItems && urlItems.length > 0) {
    const validItems: OrderItemInput[] = [];
    for (const ui of urlItems) {
      const product = products.find((p) => p.id === ui.productId);
      if (product) {
        const cap = initialCapacities?.[product.id];
        if (cap && cap.remaining <= 0) continue;
        const minQty = product.min_order_qty ?? 1;
        let qty = Math.max(ui.qty, minQty);
        if (cap && qty > cap.remaining) {
          qty = cap.remaining;
        }
        if (qty < minQty) continue;
        validItems.push({
          productId: product.id,
          name: product.name,
          price: Number(product.price),
          qty,
        });
      }
    }
    if (validItems.length > 0) return validItems;
  }

  if (initialProductId) {
    const product = products.find((p) => p.id === initialProductId);
    if (product) {
      const cap = initialCapacities?.[product.id];
      const minQty = product.min_order_qty ?? 1;
      if (!cap || cap.remaining >= minQty) {
        return [
          {
            productId: product.id,
            name: product.name,
            price: Number(product.price),
            qty: minQty,
          },
        ];
      }
    }
  }

  return [];
}

export function OrderForm({
  products,
  initialDate,
  initialProductId,
  initialItems: urlItems,
  isLoggedIn,
  initialCapacities,
  minDate,
  maxDate,
}: OrderFormProps) {
  const { locale } = useLanguage();
  const isId = locale === "id";
  const [state, formAction] = useActionState(createOrder, initialState);
  const [items, setItems] = useState<OrderItemInput[]>(() =>
    buildInitialItems(products, urlItems, initialProductId, initialCapacities)
  );
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const [mobileCartOpen, setMobileCartOpen] = useState(false);
  const [capacities, setCapacities] = useState(initialCapacities);
  const [isLoadingCapacity, setIsLoadingCapacity] = useState(false);
  const [dateError, setDateError] = useState(false);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const viewableItems = useMemo<ImageViewerItem[]>(
    () =>
      products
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
    [products, locale]
  );

  function openProductViewer(product: Product) {
    if (!product.image_url) return;
    const localized = getLocalizedProductText(product, locale);
    const idx = viewableItems.findIndex(
      (item) =>
        item.src === product.image_url && item.title === localized.name
    );
    setViewerIndex(idx >= 0 ? idx : 0);
  }

  const addTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [fields, setFields] = useState<FormFields>({
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    note: "",
    orderDate: initialDate,
    accessPassword: "",
  });

  function setField<K extends keyof FormFields>(name: K, value: FormFields[K]) {
    setFields((prev) => ({ ...prev, [name]: value }));
  }

  function handleDateChange(nextDate: string) {
    setField("orderDate", nextDate);
    if (nextDate.trim()) {
      setDateError(false);
    }

    abortRef.current?.abort();

    const trimmed = nextDate.trim();
    if (!trimmed) {
      setCapacities({});
      setIsLoadingCapacity(false);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setIsLoadingCapacity(true);

    fetch(`/api/capacity?date=${encodeURIComponent(trimmed)}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!controller.signal.aborted && data) {
          setCapacities(data.capacities ?? {});
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoadingCapacity(false);
        }
      });
  }

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  useEffect(() => {
    return () => {
      if (addTimeoutRef.current) clearTimeout(addTimeoutRef.current);
      abortRef.current?.abort();
    };
  }, []);

  function cartQtyFor(productId: string): number {
    const item = items.find((i) => i.productId === productId);
    return item?.qty ?? 0;
  }

  function addProduct(product: Product) {
    const minQty = product.min_order_qty ?? 1;
    const capacity = capacities[product.id];
    const inCart = cartQtyFor(product.id);

    if (capacity && inCart >= capacity.remaining) {
      return;
    }

    setItems((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: Number(product.price),
          qty: minQty,
        },
      ];
    });

    setJustAdded(product.id);
    if (addTimeoutRef.current) clearTimeout(addTimeoutRef.current);
    addTimeoutRef.current = setTimeout(() => {
      setJustAdded(null);
    }, 700);
  }

  function updateQty(productId: string, delta: number) {
    const product = products.find((p) => p.id === productId);
    const minQty = product?.min_order_qty ?? 1;
    const capacity = capacities[productId];

    setItems((prev) =>
      prev
        .map((i) => {
          if (i.productId !== productId) return i;
          let next = i.qty + delta;
          if (next < minQty) next = minQty;
          if (capacity && next > capacity.remaining) {
            next = capacity.remaining;
          }
          return { ...i, qty: next };
        })
        .filter((i) => i.qty > 0)
    );
  }

  function removeItem(productId: string) {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (!fields.orderDate.trim()) {
      e.preventDefault();
      setDateError(true);
      const el = document.getElementById("orderDate");
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus();
    }
  }

  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form action={formAction} onSubmit={handleSubmit} className="relative">
      <input type="hidden" name="items" value={JSON.stringify(items)} />

      <div className="lg:grid lg:grid-cols-[1fr_340px] lg:items-start lg:gap-6">
        <div className="space-y-6">
          <Section
            title={
              isId ? "1. Pilih Tanggal Pengiriman" : "1. Pick Delivery Date"
            }
          >
            <p className="mb-4 text-sm text-ink-muted">
              {isId
                ? "Tentukan tanggal acara dulu supaya sisa kuota tiap hidangan terlihat akurat."
                : "Select your target delivery date first to check live kitchen quota for each dish."}
            </p>
            <div className="space-y-1.5">
              <label
                htmlFor="orderDate"
                className="block font-mono text-xs font-semibold uppercase tracking-wide text-ink-muted"
              >
                {isId ? "Tanggal pengiriman" : "Delivery Date"}{" "}
                <span className="text-yumm-pink">*</span>
              </label>
              <input
                id="orderDate"
                name="orderDate"
                type="date"
                value={fields.orderDate}
                onChange={(e) => handleDateChange(e.target.value)}
                min={minDate}
                max={maxDate}
                className={cn(
                  "w-full rounded-xl border bg-surface px-4 py-3 font-body text-base text-ink focus:outline-hidden focus:ring-2",
                  dateError || fieldErrors.orderDate
                    ? "border-yumm-coral focus:border-yumm-coral focus:ring-yumm-coral/20"
                    : "border-border-subtle focus:border-yumm-pink focus:ring-yumm-pink/20"
                )}
              />
              {dateError && !fields.orderDate && (
                <p className="text-xs text-yumm-coral">
                  {isId
                    ? "Tanggal wajib dipilih sebelum mengirim pesanan."
                    : "Please select a delivery date before submitting."}
                </p>
              )}
              {fieldErrors.orderDate && (
                <p className="text-xs text-yumm-coral">
                  {fieldErrors.orderDate[0]}
                </p>
              )}
            </div>
          </Section>

          <Section title={isId ? "2. Pilih Hidangan" : "2. Select Dishes"}>
            {products.length === 0 ? (
              <p className="text-sm text-ink-muted">
                {isId
                  ? "Belum ada menu yang tersedia hari ini."
                  : "No dishes are currently available."}
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {products.map((product) => {
                  const capacity = capacities[product.id];
                  const inCart = cartQtyFor(product.id);
                  const remainingForUser = capacity
                    ? Math.max(capacity.remaining - inCart, 0)
                    : null;

                  return (
                    <ProductCard
                      key={product.id}
                      product={product}
                      justAdded={justAdded === product.id}
                      remainingForUser={remainingForUser}
                      hasDate={Boolean(fields.orderDate.trim())}
                      isLoadingCapacity={isLoadingCapacity}
                      isId={isId}
                      onAdd={() => addProduct(product)}
                      onViewImage={() => openProductViewer(product)}
                    />
                  );
                })}
              </div>
            )}
          </Section>

          <Section
            title={
              isId
                ? "3. Data Pemesan & Pengiriman"
                : "3. Recipient & Delivery Details"
            }
          >
            <div className="space-y-4">
              <Field
                label={isId ? "Nama lengkap" : "Recipient Name"}
                name="customerName"
                value={fields.customerName}
                onChange={(v) => setField("customerName", v)}
                error={fieldErrors.customerName?.[0]}
              />
              <Field
                label={isId ? "Nomor HP / WhatsApp" : "WhatsApp / Phone Number"}
                name="customerPhone"
                type="tel"
                placeholder="08123456789"
                value={fields.customerPhone}
                onChange={(v) => setField("customerPhone", v)}
                error={fieldErrors.customerPhone?.[0]}
              />
              <Field
                label={isId ? "Alamat pengiriman" : "Delivery Address"}
                name="customerAddress"
                textarea
                placeholder={
                  isId
                    ? "Jalan, nomor rumah/gedung, patokan, kecamatan"
                    : "Street address, building/unit number, district, landmark"
                }
                value={fields.customerAddress}
                onChange={(v) => setField("customerAddress", v)}
                error={fieldErrors.customerAddress?.[0]}
              />
              <Field
                label={isId ? "Catatan (opsional)" : "Order Notes (optional)"}
                name="note"
                textarea
                placeholder={
                  isId
                    ? "Misalnya: tiba jam 11.30 WIB, sambal dipisah, tidak pedas"
                    : "e.g., arrive at 11:30 AM, separate sauce, mild spice"
                }
                value={fields.note}
                onChange={(v) => setField("note", v)}
                error={fieldErrors.note?.[0]}
              />
            </div>
          </Section>

          {!isLoggedIn && (
            <Section
              title={
                isId ? "4. Sandi Akses Pemesanan" : "4. Guest Access Passcode"
              }
            >
              <p className="mb-3 text-sm text-ink-muted">
                {isId
                  ? "Karena kamu memesan tanpa login, masukkan sandi akses yang kamu terima dari admin lewat WhatsApp untuk menjaga antrean dapur dari pesanan palsu."
                  : "Since you are ordering without an account, enter the guest access passcode from our admin via WhatsApp to submit your order."}
              </p>
              <Field
                label={isId ? "Sandi akses" : "Access Passcode"}
                name="accessPassword"
                type="password"
                placeholder={isId ? "Sandi dari admin" : "Passcode from admin"}
                value={fields.accessPassword}
                onChange={(v) => setField("accessPassword", v)}
                error={fieldErrors.accessPassword?.[0]}
              />
            </Section>
          )}

          {items.length > 0 && <div className="h-28 lg:hidden" aria-hidden />}
        </div>

        <aside className="mt-6 hidden lg:mt-0 lg:sticky lg:top-20 lg:block">
          <DesktopCart
            items={items}
            total={total}
            itemCount={itemCount}
            error={state.error}
            onUpdateQty={updateQty}
            onRemove={removeItem}
            products={products}
          />
        </aside>
      </div>

      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden">
          <MobileCart
            items={items}
            total={total}
            itemCount={itemCount}
            error={state.error}
            expanded={mobileCartOpen}
            onToggle={() => setMobileCartOpen((v) => !v)}
            onUpdateQty={updateQty}
            onRemove={removeItem}
            products={products}
          />
        </div>
      )}
      {viewerIndex !== null && viewableItems.length > 0 && (
        <ImageViewerModal
          items={viewableItems}
          initialIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </form>
  );
}

interface ProductCardProps {
  product: Product;
  justAdded: boolean;
  remainingForUser: number | null;
  hasDate: boolean;
  isLoadingCapacity: boolean;
  isId: boolean;
  onAdd: () => void;
  onViewImage: () => void;
}

function ProductCard({
  product,
  justAdded,
  remainingForUser,
  hasDate,
  isLoadingCapacity,
  isId,
  onAdd,
  onViewImage,
}: ProductCardProps) {
  const minQty = product.min_order_qty ?? 1;
  const localized = getLocalizedProductText(product, isId ? "id" : "en");

  const utilization = useMemo(() => {
    if (remainingForUser === null) return null;
    const cap = product.daily_capacity;
    if (cap <= 0) return null;
    const used = cap - remainingForUser;
    return used / cap;
  }, [remainingForUser, product.daily_capacity]);

  const showCapacityBadge =
    hasDate &&
    !isLoadingCapacity &&
    remainingForUser !== null &&
    utilization !== null &&
    utilization >= 0.8;

  const isReadyStockEmpty = product.ready_stock <= 0;
  const isCapacityFull =
    hasDate && remainingForUser !== null && remainingForUser <= 0;
  const showOutWarning = isReadyStockEmpty || isCapacityFull;

  return (
    <div
      className={cn(
        "group flex min-w-0 items-stretch gap-2.5 rounded-2xl border p-2.5 text-left transition-all duration-150 sm:gap-3",
        justAdded
          ? "border-emerald-500 bg-emerald-500/10"
          : isCapacityFull
          ? "border-border-subtle bg-surface-muted opacity-60"
          : showOutWarning
          ? "border-amber-500/35 bg-amber-500/5 hover:border-amber-500/60"
          : "border-border-subtle bg-surface hover:border-yumm-pink/60 hover:bg-surface-muted/60"
      )}
    >
      {product.image_url ? (
        <button
          type="button"
          onClick={onViewImage}
          aria-label={isId ? `Lihat gambar ${localized.name}` : `View ${localized.name} photo`}
          className="group/img relative h-16 w-16 shrink-0 cursor-zoom-in overflow-hidden rounded-xl bg-surface-muted focus-visible:outline-2 focus-visible:outline-yumm-pink sm:h-20 sm:w-20"
        >
          <Image
            src={product.image_url}
            alt={localized.name}
            fill
            sizes="80px"
            className="object-cover transition-transform duration-300 group-hover/img:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-md bg-black/55 text-white transition-opacity sm:opacity-0 sm:group-hover/img:opacity-100"
          >
            <Expand size={10} strokeWidth={2.4} />
          </span>
        </button>
      ) : (
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-muted text-ink-muted/50 sm:h-20 sm:w-20">
          <UtensilsCrossed size={22} strokeWidth={1.5} />
        </div>
      )}

      <button
        type="button"
        onClick={onAdd}
        disabled={isCapacityFull}
        className={cn(
          "flex min-w-0 flex-1 items-center gap-2.5 text-left active:scale-[0.99]",
          isCapacityFull && "cursor-not-allowed"
        )}
      >
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <p className="truncate font-display text-xs font-bold text-ink sm:text-sm">
            {localized.name}
          </p>
          <p className="mt-0.5 truncate font-mono text-[11px] font-semibold tabular-nums text-yumm-accent sm:text-xs">
            Rp{Number(product.price).toLocaleString("id-ID")}
            {minQty > 1 && (
              <span className="ml-1.5 font-body font-normal text-ink-muted">
                · min {minQty}
              </span>
            )}
          </p>

          {isCapacityFull ? (
            <span className="mt-1 inline-block w-fit rounded-md bg-yumm-coral px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-white sm:px-2 sm:text-[10px]">
              {isId ? "Kuota tanggal penuh" : "Date quota full"}
            </span>
          ) : isReadyStockEmpty ? (
            <span className="mt-1 inline-block w-fit rounded-md bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-700 dark:text-amber-300 sm:px-2 sm:text-[10px]">
              Pre-Order
            </span>
          ) : showCapacityBadge ? (
            <span className="mt-1 inline-block w-fit rounded-md bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold tabular-nums text-ink sm:px-2 sm:text-[10px]">
              {isId
                ? `Sisa ${remainingForUser} porsi`
                : `${remainingForUser} left`}
            </span>
          ) : null}
        </div>

        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center self-center rounded-xl text-white transition-colors",
            justAdded
              ? "bg-emerald-600"
              : isCapacityFull
              ? "bg-ink-muted/40"
              : "bg-yumm-pink group-hover:bg-yumm-hover"
          )}
          aria-hidden
        >
          {justAdded ? (
            <Check size={14} strokeWidth={3} />
          ) : (
            <Plus size={14} strokeWidth={3} />
          )}
        </span>
      </button>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
      <h2 className="mb-3 font-display text-sm font-bold text-ink sm:mb-4 sm:text-base">
        {title}
      </h2>
      {children}
    </div>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  textarea?: boolean;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  textarea,
  value,
  onChange,
  error,
}: FieldProps) {
  const baseClass = cn(
    "w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 sm:px-4",
    "font-body text-xs sm:text-sm text-ink placeholder:text-ink-muted/60",
    "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
    error && "border-yumm-coral"
  );

  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={name}
        className="block font-mono text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs"
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={3}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={baseClass}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={baseClass}
        />
      )}
      {error && <p className="break-words text-xs text-yumm-coral">{error}</p>}
    </div>
  );
}