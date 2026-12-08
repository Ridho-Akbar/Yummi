"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  updateWhatsapp,
  type SettingsState,
} from "@/features/site/actions";
import type { WhatsappConfig } from "@/features/site/types";

interface WhatsappFormProps {
  initial: WhatsappConfig;
}

const initialState: SettingsState = {};

export function WhatsappForm({ initial }: WhatsappFormProps) {
  const [state, formAction] = useActionState(updateWhatsapp, initialState);
  const { locale } = useLanguage();
  const isId = locale === "id";
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6"
    >
      <header>
        <h2 className="font-display text-base font-bold text-ink">
          WhatsApp
        </h2>
        <p className="mt-1 text-xs text-ink-muted">
          {isId
            ? "Konfigurasi tombol WhatsApp mengambang di halaman depan."
            : "Configure the floating WhatsApp chat button on the storefront."}
        </p>
      </header>

      <div className="space-y-1.5">
        <label
          htmlFor="url"
          className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
        >
          {isId ? "URL WhatsApp" : "WhatsApp URL"}
        </label>
        <input
          id="url"
          name="url"
          type="url"
          defaultValue={initial.url}
          placeholder="https://wa.me/6281234567890"
          className={cn(
            "w-full rounded-yumm border border-border-subtle bg-surface px-4 py-2.5",
            "font-body text-sm text-ink placeholder:text-ink-muted/50",
            "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
            fieldErrors.url && "border-yumm-coral"
          )}
        />
        <p className="text-xs text-ink-muted">
          {isId ? (
            <>
              Format: <code>https://wa.me/62...</code> atau{" "}
              <code>https://wa.me/62...?text=...</code> untuk pesan otomatis.
            </>
          ) : (
            <>
              Format: <code>https://wa.me/62...</code> or{" "}
              <code>https://wa.me/62...?text=...</code> for a pre-filled message.
            </>
          )}
        </p>
        {fieldErrors.url && (
          <p className="text-xs text-yumm-coral">{fieldErrors.url[0]}</p>
        )}
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-yumm border border-border-subtle px-4 py-3 transition-colors hover:border-yumm-pink/40">
        <Checkbox
          name="floatingEnabled"
          defaultChecked={initial.floatingEnabled}
          wrapperClassName="mt-0.5"
        />
        <div>
          <span className="block font-display text-sm font-semibold text-ink">
            {isId ? "Aktifkan tombol mengambang" : "Enable floating button"}
          </span>
          <span className="mt-0.5 block text-xs text-ink-muted">
            {isId
              ? "Tombol WhatsApp akan muncul di pojok kanan bawah halaman depan."
              : "Displays a floating WhatsApp quick-chat button in the bottom-right corner."}
          </span>
        </div>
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
    <Button type="submit" loading={pending}>
      {pending ? savingLabel : label}
    </Button>
  );
}
