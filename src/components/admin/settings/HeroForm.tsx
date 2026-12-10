"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { ContentLangTabs } from "@/components/admin/ContentLangTabs";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  updateHero,
  type SettingsState,
} from "@/features/site/actions";
import type { HeroContent } from "@/features/site/types";
import type { Locale } from "@/lib/i18n/types";

interface HeroFormProps {
  initial: HeroContent;
}

const initialState: SettingsState = {};

export function HeroForm({ initial }: HeroFormProps) {
  const [state, formAction] = useActionState(updateHero, initialState);
  const { locale } = useLanguage();
  const [contentLang, setContentLang] = useState<Locale>(locale);
  const fieldErrors = state.fieldErrors ?? {};
  const isId = locale === "id";

  const dictId = getDictionary("id");
  const dictEn = getDictionary("en");

  const idTr = initial.translations?.id;
  const enTr = initial.translations?.en;

  const metricsId = [0, 1, 2].map((i) => ({
    label: idTr?.metrics?.[i]?.label ?? initial.metrics?.[i]?.label ?? dictId.hero.metrics[i]?.label ?? "",
    value: idTr?.metrics?.[i]?.value ?? initial.metrics?.[i]?.value ?? dictId.hero.metrics[i]?.value ?? "",
  }));

  const metricsEn = [0, 1, 2].map((i) => ({
    label: enTr?.metrics?.[i]?.label ?? dictEn.hero.metrics[i]?.label ?? "",
    value: enTr?.metrics?.[i]?.value ?? dictEn.hero.metrics[i]?.value ?? "",
  }));

  const promisesId = [0, 1, 2, 3].map((i) => ({
    title: idTr?.promises?.[i]?.title ?? initial.promises?.[i]?.title ?? dictId.hero.promises[i]?.title ?? "",
    detail: idTr?.promises?.[i]?.detail ?? initial.promises?.[i]?.detail ?? dictId.hero.promises[i]?.detail ?? "",
  }));

  const promisesEn = [0, 1, 2, 3].map((i) => ({
    title: enTr?.promises?.[i]?.title ?? dictEn.hero.promises[i]?.title ?? "",
    detail: enTr?.promises?.[i]?.detail ?? dictEn.hero.promises[i]?.detail ?? "",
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
            ? "Ubah judul, gambar utama, badge, metrik ringkas, dan poin unggulan dapur dalam 2 bahasa."
            : "Customize headline, hero image, overlay badge, key metrics, and kitchen guarantees in 2 languages."}
        </p>
      </header>

      <ContentLangTabs
        value={contentLang}
        onChange={setContentLang}
        uiLocale={locale}
      />

      {/* Shared hero image */}
      <div className="rounded-xl border border-border-subtle bg-surface p-4">
        <ImageUploadField
          name="imageUrl"
          initialUrl={initial.imageUrl}
          label={isId ? "Foto Hero (Berlaku untuk ID & EN)" : "Hero Photo (Shared for ID & EN)"}
        />
      </div>

      {/* Indonesian Content */}
      <div className={contentLang === "id" ? "space-y-4" : "hidden"}>
        <div className="space-y-1.5">
          <label
            htmlFor="kicker"
            className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {isId ? "Label Kicker Atas (ID)" : "Top Eyebrow / Kicker (ID)"}
          </label>
          <input
            id="kicker"
            name="kicker"
            type="text"
            defaultValue={idTr?.kicker ?? initial.kicker}
            placeholder={dictId.hero.kicker}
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
            {isId ? "Tagline utama (ID)" : "Main Headline (ID)"} <span className="text-yumm-coral">*</span>
          </label>
          <input
            id="tagline"
            name="tagline"
            type="text"
            defaultValue={idTr?.tagline ?? (initial.tagline || dictId.hero.tagline)}
            placeholder={dictId.hero.tagline}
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
            {isId ? "Subjudul (ID)" : "Subtitle (ID)"}
          </label>
          <textarea
            id="subtitle"
            name="subtitle"
            rows={2}
            defaultValue={idTr?.subtitle ?? initial.subtitle}
            placeholder={dictId.hero.subtitle}
            className={cn(
              "w-full rounded-xl border border-border-subtle bg-surface px-4 py-2.5",
              "font-body text-sm text-ink placeholder:text-ink-muted/50",
              "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
              fieldErrors.subtitle && "border-yumm-coral"
            )}
          />
        </div>

        <div className="grid gap-4 rounded-xl border border-border-subtle bg-surface p-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="imageBadge"
              className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              {isId ? "Badge Foto (ID)" : "Photo Badge (ID)"}
            </label>
            <input
              id="imageBadge"
              name="imageBadge"
              type="text"
              defaultValue={idTr?.imageBadge ?? initial.imageBadge}
              placeholder={dictId.hero.imageBadge}
              className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-sm text-ink focus:border-yumm-pink focus:outline-hidden"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="imageCaption"
              className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              {isId ? "Keterangan di Foto (ID)" : "Photo Caption (ID)"}
            </label>
            <textarea
              id="imageCaption"
              name="imageCaption"
              rows={2}
              defaultValue={idTr?.imageCaption ?? initial.imageCaption}
              placeholder={dictId.hero.imageCaption}
              className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-sm text-ink focus:border-yumm-pink focus:outline-hidden"
            />
          </div>
        </div>

        {/* 3 Key Metrics ID */}
        <div className="space-y-2.5 rounded-xl border border-border-subtle bg-surface p-4">
          <p className="font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {isId ? "3 Statistik Singkat Hero (ID)" : "3 Hero Summary Metrics (ID)"}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {metricsId.map((metric, idx) => (
              <div
                key={idx}
                className="space-y-1.5 rounded-lg border border-border-subtle bg-surface-elevated p-2.5"
              >
                <input
                  type="text"
                  name={`metrics[${idx}].label`}
                  defaultValue={metric.label}
                  placeholder="Label"
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-ink focus:border-yumm-pink focus:outline-hidden"
                />
                <input
                  type="text"
                  name={`metrics[${idx}].value`}
                  defaultValue={metric.value}
                  placeholder="Nilai"
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-yumm-pink focus:outline-hidden"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 4 Kitchen Promises ID */}
        <div className="space-y-2.5 rounded-xl border border-border-subtle bg-surface p-4">
          <p className="font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {isId ? "4 Poin Jaminan Dapur (ID)" : "4 Kitchen Guarantee Points (ID)"}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {promisesId.map((item, idx) => (
              <div
                key={idx}
                className="space-y-1.5 rounded-lg border border-border-subtle bg-surface-elevated p-2.5"
              >
                <input
                  type="text"
                  name={`promises[${idx}].title`}
                  defaultValue={item.title}
                  placeholder="Judul poin"
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-yumm-pink focus:outline-hidden"
                />
                <input
                  type="text"
                  name={`promises[${idx}].detail`}
                  defaultValue={item.detail}
                  placeholder="Deskripsi singkat"
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-ink-muted focus:border-yumm-pink focus:outline-hidden"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* English Content */}
      <div className={contentLang === "en" ? "space-y-4" : "hidden"}>
        <div className="space-y-1.5">
          <label
            htmlFor="kickerEn"
            className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {isId ? "Label Kicker Atas (EN)" : "Top Eyebrow / Kicker (EN)"}
          </label>
          <input
            id="kickerEn"
            name="kickerEn"
            type="text"
            defaultValue={enTr?.kicker ?? ""}
            placeholder={dictEn.hero.kicker}
            className={cn(
              "w-full rounded-xl border border-border-subtle bg-surface px-4 py-2.5",
              "font-body text-sm text-ink placeholder:text-ink-muted/50",
              "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20"
            )}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="taglineEn"
            className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {isId ? "Tagline utama (EN)" : "Main Headline (EN)"}
          </label>
          <input
            id="taglineEn"
            name="taglineEn"
            type="text"
            defaultValue={enTr?.tagline ?? ""}
            placeholder={dictEn.hero.tagline}
            className={cn(
              "w-full rounded-xl border border-border-subtle bg-surface px-4 py-2.5",
              "font-body text-sm text-ink placeholder:text-ink-muted/50",
              "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
              fieldErrors.taglineEn && "border-yumm-coral"
            )}
          />
          {fieldErrors.taglineEn && (
            <p className="text-xs text-yumm-coral">{fieldErrors.taglineEn[0]}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="subtitleEn"
            className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {isId ? "Subjudul (EN)" : "Subtitle (EN)"}
          </label>
          <textarea
            id="subtitleEn"
            name="subtitleEn"
            rows={2}
            defaultValue={enTr?.subtitle ?? ""}
            placeholder={dictEn.hero.subtitle}
            className={cn(
              "w-full rounded-xl border border-border-subtle bg-surface px-4 py-2.5",
              "font-body text-sm text-ink placeholder:text-ink-muted/50",
              "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
              fieldErrors.subtitleEn && "border-yumm-coral"
            )}
          />
        </div>

        <div className="grid gap-4 rounded-xl border border-border-subtle bg-surface p-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="imageBadgeEn"
              className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              {isId ? "Badge Foto (EN)" : "Photo Badge (EN)"}
            </label>
            <input
              id="imageBadgeEn"
              name="imageBadgeEn"
              type="text"
              defaultValue={enTr?.imageBadge ?? ""}
              placeholder={dictEn.hero.imageBadge}
              className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-sm text-ink focus:border-yumm-pink focus:outline-hidden"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="imageCaptionEn"
              className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              {isId ? "Keterangan di Foto (EN)" : "Photo Caption (EN)"}
            </label>
            <textarea
              id="imageCaptionEn"
              name="imageCaptionEn"
              rows={2}
              defaultValue={enTr?.imageCaption ?? ""}
              placeholder={dictEn.hero.imageCaption}
              className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-sm text-ink focus:border-yumm-pink focus:outline-hidden"
            />
          </div>
        </div>

        {/* 3 Key Metrics EN */}
        <div className="space-y-2.5 rounded-xl border border-border-subtle bg-surface p-4">
          <p className="font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {isId ? "3 Statistik Singkat Hero (EN)" : "3 Hero Summary Metrics (EN)"}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {metricsEn.map((metric, idx) => (
              <div
                key={idx}
                className="space-y-1.5 rounded-lg border border-border-subtle bg-surface-elevated p-2.5"
              >
                <input
                  type="text"
                  name={`metricsEn[${idx}].label`}
                  defaultValue={metric.label}
                  placeholder="Label"
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-ink focus:border-yumm-pink focus:outline-hidden"
                />
                <input
                  type="text"
                  name={`metricsEn[${idx}].value`}
                  defaultValue={metric.value}
                  placeholder="Value"
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-yumm-pink focus:outline-hidden"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 4 Kitchen Promises EN */}
        <div className="space-y-2.5 rounded-xl border border-border-subtle bg-surface p-4">
          <p className="font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {isId ? "4 Poin Jaminan Dapur (EN)" : "4 Kitchen Guarantee Points (EN)"}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {promisesEn.map((item, idx) => (
              <div
                key={idx}
                className="space-y-1.5 rounded-lg border border-border-subtle bg-surface-elevated p-2.5"
              >
                <input
                  type="text"
                  name={`promisesEn[${idx}].title`}
                  defaultValue={item.title}
                  placeholder="Point title"
                  className="w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-yumm-pink focus:outline-hidden"
                />
                <input
                  type="text"
                  name={`promisesEn[${idx}].detail`}
                  defaultValue={item.detail}
                  placeholder="Short detail"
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
    <Button type="submit" loading={pending}>
      {pending ? savingLabel : label}
    </Button>
  );
}
