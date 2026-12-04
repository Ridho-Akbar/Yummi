"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  updateHero,
  type SettingsState,
} from "@/features/site/actions";
import type { HeroContent } from "@/features/site/types";

interface HeroFormProps {
  initial: HeroContent;
}

const initialState: SettingsState = {};

export function HeroForm({ initial }: HeroFormProps) {
  const [state, formAction] = useActionState(updateHero, initialState);
  const { locale, dict } = useLanguage();
  const fieldErrors = state.fieldErrors ?? {};
  const isId = locale === "id";

  const metrics = [0, 1, 2].map((i) => ({
    label: initial.metrics?.[i]?.label ?? dict.hero.metrics[i]?.label ?? "",
    value: initial.metrics?.[i]?.value ?? dict.hero.metrics[i]?.value ?? "",
  }));

  const promises = [0, 1, 2, 3].map((i) => ({
    title: initial.promises?.[i]?.title ?? dict.hero.promises[i]?.title ?? "",
    detail: initial.promises?.[i]?.detail ?? dict.hero.promises[i]?.detail ?? "",
  }));

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-2xl border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6"
    >
      <header>
        <h2 className="font-display text-base font-bold text-ink">
          {isId ? "Konten Hero Halaman Utama" : "Homepage Hero Content"}
        </h2>
        <p className="mt-1 text-xs text-ink-muted">
          {isId
            ? "Ubah judul, gambar utama, badge, metrik ringkas, dan poin unggulan dapur."
            : "Customize headline, hero image, overlay badge, key metrics, and kitchen guarantees."}
        </p>
      </header>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="kicker"
            className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {isId ? "Label Kicker Atas" : "Top Eyebrow / Kicker"}
          </label>
          <input
            id="kicker"
            name="kicker"
            type="text"
            defaultValue={initial.kicker}
            placeholder={dict.hero.kicker}
            className={cn(
              "w-full rounded-xl border border-border-subtle bg-surface px-4 py-2.5",
              "font-body text-sm text-ink placeholder:text-ink-muted/50",
              "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20"
            )}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="tagline"
            className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {isId ? "Tagline utama" : "Main Headline"} <span className="text-yumm-coral">*</span>
          </label>
          <input
            id="tagline"
            name="tagline"
            type="text"
            defaultValue={initial.tagline || dict.hero.tagline}
            placeholder={dict.hero.tagline}
            className={cn(
              "w-full rounded-xl border border-border-subtle bg-surface px-4 py-2.5",
              "font-body text-sm text-ink placeholder:text-ink-muted/50",
              "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
              fieldErrors.tagline && "border-yumm-coral"
            )}
          />
          {fieldErrors.tagline && (
            <p className="text-xs text-yumm-coral">{fieldErrors.tagline[0]}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="subtitle"
            className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {isId ? "Subjudul" : "Subtitle"}
          </label>
          <textarea
            id="subtitle"
            name="subtitle"
            rows={2}
            defaultValue={initial.subtitle}
            placeholder={dict.hero.subtitle}
            className={cn(
              "w-full rounded-xl border border-border-subtle bg-surface px-4 py-2.5",
              "font-body text-sm text-ink placeholder:text-ink-muted/50",
              "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
              fieldErrors.subtitle && "border-yumm-coral"
            )}
          />
        </div>

        <div className="grid gap-4 rounded-xl border border-border-subtle bg-surface p-4 sm:grid-cols-2">
          <ImageUploadField
            name="imageUrl"
            initialUrl={initial.imageUrl}
            label={isId ? "Foto Hero (Opsional)" : "Hero Photo (Optional)"}
          />
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label
                htmlFor="imageBadge"
                className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
              >
                {isId ? "Badge Foto" : "Photo Badge"}
              </label>
              <input
                id="imageBadge"
                name="imageBadge"
                type="text"
                defaultValue={initial.imageBadge}
                placeholder={dict.hero.imageBadge}
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-sm text-ink focus:border-yumm-pink focus:outline-hidden"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="imageCaption"
                className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
              >
                {isId ? "Keterangan di Foto" : "Photo Caption"}
              </label>
              <textarea
                id="imageCaption"
                name="imageCaption"
                rows={2}
                defaultValue={initial.imageCaption}
                placeholder={dict.hero.imageCaption}
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-sm text-ink focus:border-yumm-pink focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* 3 Key Metrics */}
        <div className="space-y-2.5 rounded-xl border border-border-subtle bg-surface p-4">
          <p className="font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {isId ? "3 Statistik Singkat Hero" : "3 Hero Summary Metrics"}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className="space-y-1.5 rounded-lg border border-border-subtle bg-surface-elevated p-2.5"
              >
                <input
                  type="text"
                  name={`metrics[${idx}].label`}
                  defaultValue={metric.label}
                  placeholder={isId ? "Label" : "Label"}
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-ink focus:border-yumm-pink focus:outline-hidden"
                />
                <input
                  type="text"
                  name={`metrics[${idx}].value`}
                  defaultValue={metric.value}
                  placeholder={isId ? "Nilai" : "Value"}
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-yumm-pink focus:outline-hidden"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 4 Kitchen Promises */}
        <div className="space-y-2.5 rounded-xl border border-border-subtle bg-surface p-4">
          <p className="font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {isId ? "4 Poin Jaminan Dapur" : "4 Kitchen Guarantee Points"}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {promises.map((item, idx) => (
              <div
                key={idx}
                className="space-y-1.5 rounded-lg border border-border-subtle bg-surface-elevated p-2.5"
              >
                <input
                  type="text"
                  name={`promises[${idx}].title`}
                  defaultValue={item.title}
                  placeholder={isId ? "Judul poin" : "Title"}
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-yumm-pink focus:outline-hidden"
                />
                <input
                  type="text"
                  name={`promises[${idx}].detail`}
                  defaultValue={item.detail}
                  placeholder={isId ? "Deskripsi singkat" : "Short detail"}
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-ink-muted focus:border-yumm-pink focus:outline-hidden"
                />
              </div>
            ))}
          </div>
        </div>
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
