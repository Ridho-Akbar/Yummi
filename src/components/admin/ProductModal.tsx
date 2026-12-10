"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { PriceInput } from "./PriceInput";
import { ImageUploadField } from "./ImageUploadField";
import { ContentLangTabs } from "./ContentLangTabs";
import {
  createProduct,
  updateProduct,
  type ProductState,
} from "@/features/products/actions";
import type { Product } from "@/types";
import type { Locale } from "@/lib/i18n/types";

interface ProductModalProps {
  product?: Product;
  trigger: React.ReactNode;
}

export function ProductModal({ product, trigger }: ProductModalProps) {
  const [open, setOpen] = useState(false);
  const [mountKey, setMountKey] = useState(0);

  function handleOpen() {
    setMountKey((k) => k + 1);
    setOpen(true);
  }

  if (!open) {
    return <div onClick={handleOpen}>{trigger}</div>;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1B1917]/55 p-3 backdrop-blur-md dark:bg-[#0D0C0B]/75 sm:items-center sm:p-4"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="scrollbar-yumm max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border-subtle bg-surface-elevated p-4 shadow-xl sm:p-6"
      >
        <ProductForm
          key={mountKey}
          product={product}
          onClose={() => setOpen(false)}
        />
      </div>
    </div>
  );
}

interface ProductFormProps {
  product?: Product;
  onClose: () => void;
}

const initialState: ProductState = {};

function ProductForm({ product, onClose }: ProductFormProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [contentLang, setContentLang] = useState<Locale>(locale);
  const action = product ? updateProduct : createProduct;
  const [state, formAction] = useActionState(action, initialState);
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <>
      <div className="mb-4 flex items-start justify-between gap-3 sm:mb-6">
        <h2 className="font-display text-lg font-bold text-ink sm:text-xl">
          {product
            ? isEn
              ? "Edit Product"
              : "Edit Produk"
            : isEn
              ? "Add Product"
              : "Tambah Produk"}
        </h2>
        <button
          onClick={onClose}
          aria-label={isEn ? "Close" : "Tutup"}
          className="rounded-full p-1.5 text-ink-muted transition-colors hover:bg-surface-muted sm:p-2"
        >
          ×
        </button>
      </div>

      <form action={formAction} className="space-y-4">
        {product && (
          <input type="hidden" name="productId" value={product.id} />
        )}

        <ContentLangTabs
          value={contentLang}
          onChange={setContentLang}
          uiLocale={locale}
        />

        {/* Indonesian Product Info */}
        <div className={contentLang === "id" ? "space-y-4" : "hidden"}>
          <Field
            label={isEn ? "Product name (ID)" : "Nama produk (ID)"}
            name="name"
            defaultValue={product?.name ?? ""}
            placeholder="Contoh: Nasi Box Ayam Sambal Matah"
            error={fieldErrors.name?.[0]}
          />

          <Field
            label={isEn ? "Description (ID)" : "Deskripsi (ID)"}
            name="description"
            textarea
            defaultValue={product?.description ?? ""}
            placeholder="Deskripsi singkat yang akan dilihat pelanggan"
            error={fieldErrors.description?.[0]}
          />
        </div>

        {/* English Product Info */}
        <div className={contentLang === "en" ? "space-y-4" : "hidden"}>
          <Field
            label={isEn ? "Product name (EN)" : "Nama produk (EN)"}
            name="nameEn"
            defaultValue={product?.nameEn ?? ""}
            placeholder="Example: Chicken Rice Bowl with Sambal Matah"
            error={fieldErrors.nameEn?.[0] || fieldErrors.name?.[0]}
          />

          <Field
            label={isEn ? "Description (EN)" : "Deskripsi (EN)"}
            name="descriptionEn"
            textarea
            defaultValue={product?.descriptionEn ?? ""}
            placeholder="Short English description shown to customers"
            error={fieldErrors.descriptionEn?.[0]}
          />
        </div>

        <ImageUploadField
          name="imageUrl"
          initialUrl={product?.image_url ?? null}
          error={fieldErrors.imageUrl?.[0]}
        />

        <PriceInput
          name="price"
          defaultValue={product ? Number(product.price) : undefined}
          hint={
            isEn
              ? "Type 150 for Rp150,000. Minimum Rp1,000."
              : "Ketik 150 untuk Rp150.000. Minimal Rp1.000."
          }
          error={fieldErrors.price?.[0]}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label={isEn ? "Ready stock today" : "Stok siap antar (hari ini)"}
            name="readyStock"
            type="number"
            defaultValue={product ? String(product.ready_stock) : "0"}
            placeholder="0"
            hint={
              isEn
                ? "Already-cooked portions ready today. Doesn't limit future pre-order dates."
                : "Porsi matang yang ready hari ini. Tidak membatasi pre-order tanggal mendatang."
            }
            error={fieldErrors.readyStock?.[0]}
          />
          <Field
            label={
              isEn ? "Daily cook quota (PO limit)" : "Kuota masak / hari (batas PO)"
            }
            name="dailyCapacity"
            type="number"
            defaultValue={product ? String(product.daily_capacity) : "50"}
            placeholder="50"
            hint={
              isEn
                ? "Max portions accepted per delivery date (resets per date). Set 0 to pause PO."
                : "Maksimal total porsi per 1 tanggal kirim (reset per tanggal). Isi 0 untuk tutup PO."
            }
            error={fieldErrors.dailyCapacity?.[0]}
          />
        </div>

        <Field
          label={isEn ? "Minimum order (qty)" : "Minimum order (qty)"}
          name="minOrderQty"
          type="number"
          defaultValue={product ? String(product.min_order_qty) : "1"}
          placeholder="1"
          hint={
            isEn
              ? "Minimum quantity per order. Enter 1 if no minimum."
              : "Jumlah minimal per pesanan. Isi 1 kalau tidak ada minimum."
          }
          error={fieldErrors.minOrderQty?.[0]}
        />

        <label className="flex cursor-pointer items-center gap-3 rounded-yumm border border-border-subtle px-4 py-3 transition-colors hover:border-yumm-pink/40">
          <Checkbox
            name="isAvailable"
            defaultChecked={product?.is_available ?? true}
          />
          <span className="text-sm text-ink">
            {isEn
              ? "Show product on order form"
              : "Tampilkan produk di form pesanan"}
          </span>
        </label>

        {state.error && (
          <div className="rounded-yumm border border-yumm-coral/30 bg-yumm-coral/10 px-4 py-3 text-sm text-yumm-coral">
            {state.error}
          </div>
        )}
        {state.success && (
          <div className="rounded-yumm border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
            {state.success}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="flex-1"
          >
            {isEn ? "Close" : "Tutup"}
          </Button>
          <SubmitButton isEdit={!!product} />
        </div>
      </form>
    </>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  defaultValue?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
}

function Field({
  label,
  name,
  type = "text",
  textarea,
  defaultValue,
  placeholder,
  hint,
  error,
}: FieldProps) {
  const baseClass = cn(
    "w-full rounded-xl border border-border-subtle bg-surface px-4 py-2.5",
    "font-body text-sm text-ink placeholder:text-ink-muted/50",
    "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
    error && "border-yumm-coral"
  );

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={name}
        className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={2}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className={baseClass}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className={baseClass}
        />
      )}
      {hint && !error && <p className="text-xs text-ink-muted">{hint}</p>}
      {error && <p className="text-xs text-yumm-coral">{error}</p>}
    </div>
  );
}

function SubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  const { locale } = useLanguage();
  const isEn = locale === "en";

  return (
    <Button type="submit" loading={pending} className="flex-1">
      {pending
        ? isEn
          ? "Saving..."
          : "Menyimpan..."
        : isEdit
          ? isEn
            ? "Save"
            : "Simpan"
          : isEn
            ? "Add"
            : "Tambah"}
    </Button>
  );
}