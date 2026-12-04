"use client";

import { useState, useTransition } from "react";
import { RotateCcw, Loader2 } from "lucide-react";
import { restoreOrder } from "@/features/orders/actions";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function RestoreOrderButton({ orderId }: { orderId: string }) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { locale } = useLanguage();
  const isId = locale === "id";

  function handleRestore() {
    startTransition(async () => {
      await restoreOrder(orderId);
      setConfirming(false);
    });
  }

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleRestore}
          disabled={isPending}
          className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
        >
          {isPending && <Loader2 size={12} className="animate-spin" />}
          {isId ? "Ya, pulihkan" : "Confirm"}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          disabled={isPending}
          className="rounded-full bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-ink-muted hover:text-ink"
        >
          {isId ? "Batal" : "Cancel"}
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      disabled={isPending}
      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/25 disabled:opacity-50 dark:text-emerald-300"
    >
      <RotateCcw size={12} />
      {isId ? "Pulihkan" : "Restore"}
    </button>
  );
}
