"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { ContentLangTabs } from "@/components/admin/ContentLangTabs";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  updateStoreInfo,
  type SettingsState,
} from "@/features/site/actions";
import type { StoreInfo } from "@/features/site/types";
import type { Locale } from "@/lib/i18n/types";

interface StoreInfoFormProps {
  initial: StoreInfo;
}

const initialState: SettingsState = {};

export function StoreInfoForm({ initial }: StoreInfoFormProps) {
  const [state, formAction] = useActionState(updateStoreInfo, initialState);
  const { locale } = useLanguage();
  const [contentLang, setContentLang] = useState<Locale>(locale);
  const fieldErrors = state.fieldErrors ?? {};
  const isId = locale === "id";

  const idTagline = initial.translations?.id?.tagline ?? initial.tagline;
  const enTagline = initial.translations?.en?.tagline ?? "";
  const idHours = initial.translations?.id?.hours ?? initial.hours;
  const enHours = initial.translations?.en?.hours ?? "";

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6"
    >
      <header>
        <h2 className="font-display text-base font-bold text-ink">
          {isId ? "Info & Branding Toko" : "Store Info & Branding"}
        </h2>
        <p className="mt-1 text-xs text-ink-muted">
          {isId
            ? "Nama, logo, dan kontak ini tampil di navbar, header publik, dan footer."
            : "Store name, custom logo, and contact info displayed across the navbar and footer."}
        </p>
      </header>

      <ContentLangTabs
        value={contentLang}
        onChange={setContentLang}
        uiLocale={locale}
      />

      <div className="flex flex-col gap-4 rounded-xl border border-border-subtle bg-surface p-3.5 sm:flex-row sm:items-start sm:gap-6 sm:p-4">
        <div className="shrink-0">
          <ImageUploadField
            name="logoUrl"
            initialUrl={initial.logoUrl}
            label={isId ? "Logo Brand (Opsional)" : "Brand Logo (Optional)"}
            previewAspect="square"
            error={fieldErrors.logoUrl?.[0]}
          />
        </div>
        <div className="flex-1 space-y-3">
          <Field
            label={isId ? "Nama Brand / Toko" : "Brand / Store Name"}
            name="name"
            defaultValue={initial.name}
            placeholder="Yumm!"
            error={fieldErrors.name?.[0]}
            required
          />
          <p className="text-[11px] leading-relaxed text-ink-muted">
            {isId
              ? "Kosongkan logo jika ingin memakai ikon emblem bawaan. Jika diisi, logo akan otomatis tampil di samping nama brand."
              : "Leave the logo blank to use the built-in emblem icon. When uploaded, your custom logo replaces it beside the brand name."}
          </p>
        </div>
      </div>

      {/* Bilingual fields: Indonesia (ID) */}
      <div className={contentLang === "id" ? "grid gap-4 sm:grid-cols-2" : "hidden"}>
        <Field
          label={isId ? "Tagline singkat (ID)" : "Short Tagline (ID)"}
          name="tagline"
          defaultValue={idTagline}
          placeholder="Dapur pre-order & katering rumahan"
          error={fieldErrors.tagline?.[0]}
        />
        <Field
          label={isId ? "Jam operasional (ID)" : "Operating Hours (ID)"}
          name="hours"
          defaultValue={idHours}
          placeholder="Senin - Sabtu, 08.00 - 20.00 WIB"
          error={fieldErrors.hours?.[0]}
        />
      </div>

      {/* Bilingual fields: English (EN) */}
      <div className={contentLang === "en" ? "grid gap-4 sm:grid-cols-2" : "hidden"}>
        <Field
          label={isId ? "Tagline singkat (EN)" : "Short Tagline (EN)"}
          name="taglineEn"
          defaultValue={enTagline}
          placeholder="Fresh pre-order kitchen & homestyle catering"
          error={fieldErrors.taglineEn?.[0]}
        />
        <Field
          label={isId ? "Jam operasional (EN)" : "Operating Hours (EN)"}
          name="hoursEn"
          defaultValue={enHours}
          placeholder="Monday - Saturday, 08:00 - 20:00 WIB"
          error={fieldErrors.hoursEn?.[0]}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={isId ? "Nomor telepon" : "Phone Number"}
          name="phone"
          defaultValue={initial.phone}
          placeholder="0812-3456-7890"
          error={fieldErrors.phone?.[0]}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          defaultValue={initial.email}
          placeholder="hello@yummkitchen.com"
          error={fieldErrors.email?.[0]}
        />
      </div>

      <Field
        label={isId ? "Alamat lengkap" : "Full Address"}
        name="address"
        textarea
        defaultValue={initial.address}
        placeholder={
          isId
            ? "Jalan, nomor, kelurahan, kecamatan, kota"
            : "Street address, district, city"
        }
        error={fieldErrors.address?.[0]}
      />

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

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  defaultValue?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
}

function Field({
  label,
  name,
  type = "text",
  textarea,
  defaultValue,
  placeholder,
  error,
  required,
}: FieldProps) {
  const baseClass = cn(
    "w-full rounded-yumm border border-border-subtle bg-surface px-4 py-2.5",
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
        {required && <span className="ml-1 text-yumm-coral">*</span>}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={3}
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
      {error && <p className="text-xs text-yumm-coral">{error}</p>}
    </div>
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
