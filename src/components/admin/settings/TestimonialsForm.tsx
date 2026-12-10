"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import {
  Calendar,
  Expand,
  ImagePlus,
  Loader2,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  updateTestimonials,
  type SettingsState,
} from "@/features/site/actions";
import type { TestimonialItem } from "@/features/site/types";
import { uploadProductImage } from "@/lib/supabase/storage";
import { getWibTodayString } from "@/lib/calendar";
import { ImageViewerModal } from "@/components/ui/ImageViewerModal";

interface TestimonialsFormProps {
  initialItems: TestimonialItem[];
}

interface EditableTestimonial {
  key: string;
  imageUrl: string;
  postedAt: string;
}

const MAX_TESTIMONIALS = 12;
const initialState: SettingsState = {};

export function TestimonialsForm({ initialItems }: TestimonialsFormProps) {
  const [state, formAction] = useActionState(updateTestimonials, initialState);
  const { locale, dict } = useLanguage();
  const isId = locale === "id";

  const [items, setItems] = useState<EditableTestimonial[]>(() => {
    const source =
      initialItems.length > 0 ? initialItems : [...dict.testimonials.defaultItems];
    return source.map((item, idx) => ({
      key: `init-${idx}-${item.postedAt}`,
      imageUrl: item.imageUrl,
      postedAt: item.postedAt || getWibTodayString(),
    }));
  });

  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  function addItem() {
    if (items.length >= MAX_TESTIMONIALS) return;
    setItems((prev) => [
      ...prev,
      {
        key: `new-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        imageUrl: "",
        postedAt: getWibTodayString(),
      },
    ]);
  }

  function removeItem(key: string) {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }

  function updateItem(
    key: string,
    patch: Partial<Pick<EditableTestimonial, "imageUrl" | "postedAt">>
  ) {
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, ...patch } : item))
    );
  }

  async function handleFileChange(
    key: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadError(null);
    setUploadingKey(key);

    const res = await uploadProductImage(file);
    if (res.error || !res.url) {
      setUploadError(
        res.error ||
          (isId ? "Gagal mengunggah screenshot." : "Failed to upload screenshot.")
      );
      setUploadingKey(null);
      return;
    }

    updateItem(key, { imageUrl: res.url });
    setUploadingKey(null);
  }

  const hasMissingImage = items.some((item) => !item.imageUrl.trim());

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-2xl border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6"
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold text-ink">
            {isId ? "Screenshot Testimoni" : "Testimonial Screenshots"}
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            {isId
              ? "Unggah gambar screenshot ulasan pelanggan beserta tanggal posting (maksimal 12). Identitas pelanggan dan nama produk otomatis disembunyikan."
              : "Upload customer feedback screenshots with post dates (up to 12). Customer identity and product names are automatically hidden."}
          </p>
        </div>

        <button
          type="button"
          onClick={addItem}
          disabled={items.length >= MAX_TESTIMONIALS}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted disabled:opacity-40"
        >
          <Plus size={14} />
          {isId ? "Tambah Screenshot" : "Add Screenshot"}
        </button>
      </header>

      {uploadError && (
        <div className="rounded-xl border border-yumm-coral/30 bg-yumm-coral/10 px-4 py-2.5 text-xs text-yumm-coral">
          {uploadError}
        </div>
      )}

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border-subtle bg-surface px-4 py-8 text-center">
          <ImagePlus size={26} className="text-ink-muted/60" />
          <p className="mt-2 font-display text-sm font-semibold text-ink">
            {isId ? "Belum ada screenshot testimoni" : "No testimonial screenshots"}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {isId
              ? "Klik 'Tambah Screenshot' atau simpan untuk menggunakan gambar bawaan."
              : "Click 'Add Screenshot' or save to fall back to default screenshots."}
          </p>
        </div>
      ) : (
        <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, idx) => {
            const isUploading = uploadingKey === item.key;
            return (
              <div
                key={item.key}
                className="flex flex-col justify-between space-y-3 rounded-xl border border-border-subtle bg-surface p-3.5"
              >
                <input
                  type="hidden"
                  name={`items[${idx}].imageUrl`}
                  value={item.imageUrl}
                />

                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-ink-muted">
                    #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-yumm-coral hover:bg-yumm-coral/10"
                  >
                    <Trash2 size={13} />
                    {isId ? "Hapus" : "Remove"}
                  </button>
                </div>

                {item.imageUrl ? (
                  <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-border-subtle bg-surface-muted">
                    <Image
                      src={item.imageUrl}
                      alt={`Screenshot ${idx + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      unoptimized={item.imageUrl.startsWith("data:")}
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2.5">
                      <button
                        type="button"
                        onClick={() => setPreviewUrl(item.imageUrl)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg bg-white/15 px-2.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                      >
                        <Expand size={12} />
                        {isId ? "Lihat" : "View"}
                      </button>

                      <label className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg bg-yumm-pink px-2.5 text-xs font-semibold text-white transition-colors hover:bg-yumm-hover">
                        {isUploading ? (
                          <Loader2 size={12} className="animate-spin" />
                        ) : (
                          <Upload size={12} />
                        )}
                        <span>{isId ? "Ganti" : "Replace"}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) => handleFileChange(item.key, e)}
                          disabled={isUploading}
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <label className="flex aspect-[3/4] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border-subtle bg-surface-elevated p-4 text-center transition-colors hover:border-yumm-pink hover:bg-yumm-pink/5">
                    {isUploading ? (
                      <>
                        <Loader2 size={22} className="animate-spin text-yumm-pink" />
                        <span className="font-display text-xs font-semibold text-yumm-pink">
                          {isId ? "Mengunggah..." : "Uploading..."}
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yumm-pink/10 text-yumm-pink">
                          <Upload size={18} />
                        </div>
                        <span className="font-display text-xs font-semibold text-ink">
                          {isId ? "Unggah Screenshot *" : "Upload Screenshot *"}
                        </span>
                        <span className="text-[11px] text-ink-muted">
                          JPG, PNG, WebP (maks. 5 MB)
                        </span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => handleFileChange(item.key, e)}
                      disabled={isUploading}
                    />
                  </label>
                )}

                <div className="space-y-1">
                  <label className="flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                    <Calendar size={12} />
                    <span>{isId ? "Tanggal Post *" : "Post Date *"}</span>
                  </label>
                  <input
                    type="date"
                    name={`items[${idx}].postedAt`}
                    value={item.postedAt}
                    onChange={(e) =>
                      updateItem(item.key, { postedAt: e.target.value })
                    }
                    required
                    className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 font-mono text-xs text-ink focus:border-yumm-pink focus:outline-hidden"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {hasMissingImage && (
        <p className="text-xs text-amber-600 dark:text-amber-400">
          {isId
            ? "Unggah gambar screenshot untuk semua kartu sebelum menyimpan."
            : "Upload a screenshot image for every card before saving."}
        </p>
      )}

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

      <div className="flex justify-end">
        <SubmitButton
          savingLabel={isId ? "Menyimpan..." : "Saving..."}
          label={isId ? "Simpan" : "Save"}
          disabled={Boolean(uploadingKey) || hasMissingImage}
        />
      </div>

      {previewUrl && (
        <ImageViewerModal
          items={[
            {
              src: previewUrl,
              alt: isId ? "Screenshot testimoni" : "Testimonial screenshot",
            },
          ]}
          onClose={() => setPreviewUrl(null)}
        />
      )}
    </form>
  );
}

function SubmitButton({
  savingLabel,
  label,
  disabled,
}: {
  savingLabel: string;
  label: string;
  disabled?: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" loading={pending} disabled={disabled}>
      {pending ? savingLabel : label}
    </Button>
  );
}
