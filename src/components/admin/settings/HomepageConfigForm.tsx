"use client";

import { useRouter } from "next/navigation";
import { useActionState, useTransition } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  updateHomepageConfig,
  type SettingsState,
} from "@/features/site/actions";
import type { HomepageConfig } from "@/features/site/types";

interface HomepageConfigFormProps {
  initial: HomepageConfig;
}

const initialState: SettingsState = {};

export function HomepageConfigForm({ initial }: HomepageConfigFormProps) {
  const router = useRouter();
  const [isNavigatingPins, startPinsTransition] = useTransition();
  const [state, formAction] = useActionState(
    updateHomepageConfig,
    initialState
  );
  const { locale } = useLanguage();
  const isId = locale === "id";

  const categories: {
    key: keyof HomepageConfig;
    label: string;
    description: string;
  }[] = [
    {
      key: "latestCount",
      label: isId ? "Terbaru" : "New Arrivals",
      description: isId
        ? "Produk yang baru ditambahkan."
        : "Recently added kitchen dishes.",
    },
    {
      key: "bestSellerCount",
      label: isId ? "Best Seller" : "Chef's Favorites",
      description: isId
        ? "Produk paling laris sepanjang masa."
        : "Signature dishes our regulars love.",
    },
    {
      key: "terlarisCount",
      label: isId ? "Terlaris" : "Most Ordered",
      description: isId
        ? "Produk paling banyak dipesan dalam 30 hari terakhir."
        : "Top ordered dishes over the last 30 days.",
    },
  ];

  const total =
    initial.latestCount + initial.terlarisCount + initial.bestSellerCount;

  return (
    <div className="space-y-5">
      <form
        action={formAction}
        className="space-y-5 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6"
      >
        <header>
          <h2 className="font-display text-base font-bold text-ink">
            {isId ? "Jumlah Produk di Homepage" : "Homepage Featured Dish Limits"}
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            {isId
              ? "Atur berapa banyak produk yang tampil per kategori."
              : "Configure how many dishes appear per category on the landing page."}
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.key}
              className="rounded-yumm border border-border-subtle bg-surface/50 p-4"
            >
              <label
                htmlFor={cat.key}
                className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted"
              >
                {cat.label}
              </label>
              <input
                id={cat.key}
                name={cat.key}
                type="number"
                min={0}
                max={6}
                defaultValue={initial[cat.key]}
                className={cn(
                  "mt-2 w-full rounded-yumm border border-border-subtle bg-surface-elevated px-4 py-2.5",
                  "font-display text-2xl font-bold text-ink",
                  "focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20"
                )}
              />
              <p className="mt-2 text-xs text-ink-muted">{cat.description}</p>
            </div>
          ))}
        </div>

        <div className="rounded-yumm bg-amber-500/10 px-4 py-3 text-xs text-ink">
          <strong>{isId ? "Catatan:" : "Note:"}</strong>{" "}
          {isId
            ? `Setiap kategori minimal 0 dan maksimal 6 produk. Set 0 kalau ingin menyembunyikan kategori tersebut. Total saat ini: ${total} produk.`
            : `Each category accepts 0 to 6 dishes. Set to 0 to hide a category. Current total shown: ${total} dishes.`}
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

      <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-base font-bold text-ink">
              {isId ? "Pin Produk Tertentu" : "Pin Specific Dishes"}
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              {isId
                ? "Pilih produk spesifik untuk tampil di homepage. Slot kosong diisi otomatis oleh sistem."
                : "Choose exact dishes pinned on the storefront. Remaining slots fill automatically."}
            </p>
          </div>
          <button
            type="button"
            disabled={isNavigatingPins}
            onClick={() =>
              startPinsTransition(() => {
                router.push("/admin/settings?tab=pins");
              })
            }
            className="inline-flex shrink-0 items-center gap-1.5 rounded-yumm bg-yumm-pink px-4 py-2 font-display text-xs font-semibold text-white transition-colors hover:bg-yumm-coral disabled:cursor-wait disabled:opacity-75"
          >
            {isId ? "Atur Pin" : "Manage Pins"}
            {isNavigatingPins ? (
              <Loader2 size={12} className="animate-spin" strokeWidth={2.5} />
            ) : (
              <ArrowRight size={12} strokeWidth={2.5} />
            )}
          </button>
        </div>
      </div>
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