"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  updateFooter,
  type SettingsState,
} from "@/features/site/actions";
import type { FooterContent } from "@/features/site/types";

interface FooterFormProps {
  initial: FooterContent;
}

const initialState: SettingsState = {};

export function FooterForm({ initial }: FooterFormProps) {
  const [state, formAction] = useActionState(updateFooter, initialState);
  const { locale } = useLanguage();
  const isId = locale === "id";
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-2xl border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6"
    >
      <header>
        <h2 className="font-display text-base font-bold text-ink">Footer</h2>
        <p className="mt-1 text-xs text-ink-muted">
          {isId
            ? "Teks yang tampil di bagian paling bawah halaman depan."
            : "Copy displayed at the bottom of the storefront."}
        </p>
      </header>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="tagline"
            className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {isId ? "Tagline footer" : "Footer Tagline"}
          </label>
          <input
            id="tagline"
            name="tagline"
            type="text"
            defaultValue={initial.tagline}
            placeholder={
              isId
                ? "Masakan segar rumahan & katering untuk setiap momen spesial."
                : "Freshly cooked daily meals & catering for every occasion."
            }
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
            htmlFor="copyright"
            className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            Copyright
          </label>
          <input
            id="copyright"
            name="copyright"
            type="text"
            defaultValue={initial.copyright}
            placeholder="© 2026 Yumm! Kitchen"
            className={cn(
              "w-full rounded-xl border border-border-subtle bg-surface px-4 py-2.5",
              "font-body text-sm text-ink placeholder:text-ink-muted/50",
              "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
              fieldErrors.copyright && "border-yumm-coral"
            )}
          />
          <p className="text-xs text-ink-muted">
            {isId
              ? "Nama toko, alamat, dan jam buka diambil otomatis dari pengaturan Info Toko."
              : "Store name, address, and opening hours are pulled automatically from Store Info."}
          </p>
          {fieldErrors.copyright && (
            <p className="text-xs text-yumm-coral">
              {fieldErrors.copyright[0]}
            </p>
          )}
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
        <SubmitButton
          savingLabel={isId ? "Menyimpan..." : "Saving..."}
          label={isId ? "Simpan" : "Save"}
        />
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
