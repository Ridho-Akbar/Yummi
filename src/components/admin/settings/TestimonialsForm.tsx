"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  updateTestimonials,
  type SettingsState,
} from "@/features/site/actions";
import type { TestimonialItem } from "@/features/site/types";

interface TestimonialsFormProps {
  initialItems: TestimonialItem[];
}

const initialState: SettingsState = {};

export function TestimonialsForm({ initialItems }: TestimonialsFormProps) {
  const [state, formAction] = useActionState(updateTestimonials, initialState);
  const { locale, dict } = useLanguage();
  const isId = locale === "id";

  const [items, setItems] = useState<TestimonialItem[]>(() =>
    initialItems.length > 0 ? initialItems : [...dict.testimonials.defaultItems]
  );

  function addItem() {
    if (items.length >= 6) return;
    setItems((prev) => [
      ...prev,
      { quote: "", author: "", context: "", menu: "" },
    ]);
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-2xl border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6"
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold text-ink">
            {isId ? "Testimoni Pelanggan" : "Customer Testimonials"}
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            {isId
              ? "Ulasan pilihan yang tampil di halaman utama (maksimal 6)."
              : "Featured customer stories shown on the homepage (up to 6)."}
          </p>
        </div>

        <button
          type="button"
          onClick={addItem}
          disabled={items.length >= 6}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted disabled:opacity-40"
        >
          <Plus size={14} />
          {isId ? "Tambah" : "Add Review"}
        </button>
      </header>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="space-y-3 rounded-xl border border-border-subtle bg-surface p-3.5 sm:p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-ink-muted">
                #{idx + 1}
              </span>
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeItem(idx)}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-yumm-coral hover:bg-yumm-coral/10"
                >
                  <Trash2 size={13} />
                  {isId ? "Hapus" : "Remove"}
                </button>
              )}
            </div>

            <div className="space-y-1">
              <label className="block font-display text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                {isId ? "Kutipan Ulasan *" : "Quote *"}
              </label>
              <textarea
                name={`items[${idx}].quote`}
                rows={2}
                defaultValue={item.quote}
                required
                placeholder={isId ? "Tulis pengalaman pelanggan..." : "Write customer feedback..."}
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-sm text-ink focus:border-yumm-pink focus:outline-hidden"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1">
                <label className="block font-display text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  {isId ? "Nama *" : "Author Name *"}
                </label>
                <input
                  type="text"
                  name={`items[${idx}].author`}
                  defaultValue={item.author}
                  required
                  placeholder="Dimas Hartono"
                  className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-sm text-ink focus:border-yumm-pink focus:outline-hidden"
                />
              </div>
              <div className="space-y-1">
                <label className="block font-display text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  {isId ? "Konteks / Kota" : "Context / Location"}
                </label>
                <input
                  type="text"
                  name={`items[${idx}].context`}
                  defaultValue={item.context}
                  placeholder="Office Coordinator · Kemang"
                  className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-sm text-ink focus:border-yumm-pink focus:outline-hidden"
                />
              </div>
              <div className="space-y-1">
                <label className="block font-display text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  {isId ? "Menu Dipesan" : "Ordered Menu"}
                </label>
                <input
                  type="text"
                  name={`items[${idx}].menu`}
                  defaultValue={item.menu}
                  placeholder="Grilled Chicken Box"
                  className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-sm text-ink focus:border-yumm-pink focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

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
        <SubmitButton savingLabel={isId ? "Menyimpan..." : "Saving..."} label={isId ? "Simpan" : "Save"} />
      </div>
    </form>
  );
}

function SubmitButton({ savingLabel, label }: { savingLabel: string; label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? savingLabel : label}
    </Button>
  );
}
