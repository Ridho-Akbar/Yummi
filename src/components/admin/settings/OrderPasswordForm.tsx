"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, KeyRound, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  updateOrderPassword,
  type SettingsState,
} from "@/features/site/actions";
import type { OrderAccess } from "@/features/site/types";

interface OrderPasswordFormProps {
  initial: OrderAccess;
}

const initialState: SettingsState = {};

export function OrderPasswordForm({ initial }: OrderPasswordFormProps) {
  const [state, formAction] = useActionState(
    updateOrderPassword,
    initialState
  );
  const { locale } = useLanguage();
  const isId = locale === "id";
  const fieldErrors = state.fieldErrors ?? {};

  const hasPassword = Boolean(initial.passwordHash);
  const updatedAt = initial.updatedAt
    ? new Date(initial.updatedAt).toLocaleString(isId ? "id-ID" : "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6"
    >
      <header>
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
              hasPassword
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "bg-yumm-coral/15 text-yumm-coral"
            )}
          >
            {hasPassword ? (
              <ShieldCheck size={18} strokeWidth={2.2} />
            ) : (
              <AlertCircle size={18} strokeWidth={2.2} />
            )}
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-ink">
              {isId ? "Sandi Akses Order" : "Guest Order Access Passcode"}
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              {isId
                ? "Sandi yang diberikan ke pelanggan tanpa akun agar bisa memesan."
                : "Passcode given to guest customers so they can submit orders without signing in."}
            </p>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "rounded-yumm border px-4 py-3 text-xs",
          hasPassword
            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
            : "border-yumm-coral/30 bg-yumm-coral/10 text-yumm-coral"
        )}
      >
        {hasPassword ? (
          <>
            <strong>
              {isId ? "Sandi sudah diatur." : "Passcode configured."}
            </strong>
            {updatedAt && (
              <span className="ml-1 opacity-85">
                {isId
                  ? `Terakhir diperbarui: ${updatedAt}.`
                  : `Last updated: ${updatedAt}.`}
              </span>
            )}
          </>
        ) : isId ? (
          <>
            <strong>Belum ada sandi kustom.</strong> Sistem masih memakai nilai
            dari environment <code>ADMIN_ORDER_PASSWORD</code>. Isi form di
            bawah untuk memindahkannya ke database.
          </>
        ) : (
          <>
            <strong>No custom passcode set.</strong> Using fallback{" "}
            <code>ADMIN_ORDER_PASSWORD</code> environment variable. Set a
            passcode below to store it in the database.
          </>
        )}
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="newPassword"
            className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            <KeyRound size={12} strokeWidth={2.5} />
            {isId ? "Sandi baru" : "New passcode"}
          </label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            placeholder={isId ? "Minimal 6 karakter" : "Minimum 6 characters"}
            className={cn(
              "w-full rounded-yumm border border-border-subtle bg-surface px-4 py-2.5",
              "font-body text-sm text-ink placeholder:text-ink-muted/50",
              "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
              fieldErrors.newPassword && "border-yumm-coral"
            )}
          />
          {fieldErrors.newPassword && (
            <p className="text-xs text-yumm-coral">
              {fieldErrors.newPassword[0]}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="confirmPassword"
            className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            <KeyRound size={12} strokeWidth={2.5} />
            {isId ? "Konfirmasi sandi baru" : "Confirm new passcode"}
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder={isId ? "Ulangi sandi baru" : "Repeat new passcode"}
            className={cn(
              "w-full rounded-yumm border border-border-subtle bg-surface px-4 py-2.5",
              "font-body text-sm text-ink placeholder:text-ink-muted/50",
              "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20",
              fieldErrors.confirmPassword && "border-yumm-coral"
            )}
          />
          {fieldErrors.confirmPassword && (
            <p className="text-xs text-yumm-coral">
              {fieldErrors.confirmPassword[0]}
            </p>
          )}
        </div>
      </div>

      <div className="rounded-yumm bg-surface-muted px-4 py-3 text-xs text-ink-muted">
        <strong>Tips:</strong>{" "}
        {isId
          ? "Setelah menyimpan, segera beritahu pelanggan yang butuh sandi baru lewat WhatsApp. Sandi lama otomatis tidak berlaku."
          : "After saving, share the updated passcode with guest customers via WhatsApp. The previous passcode stops working immediately."}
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
          label={
            hasPassword
              ? isId
                ? "Perbarui sandi"
                : "Update passcode"
              : isId
              ? "Simpan sandi"
              : "Save passcode"
          }
        />
      </div>
    </form>
  );
}

function SubmitButton({
  savingLabel,
  label,
}: {
  savingLabel: string;
  label: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? savingLabel : label}
    </Button>
  );
}
