"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  adjustReadyStock,
  setReadyStockToZero,
} from "@/features/products/actions";

interface QuickRestockButtonsProps {
  productId: string;
  currentStock: number;
}

const QUICK_BUTTONS: { label: string; delta: number }[] = [
  { label: "−10", delta: -10 },
  { label: "−1", delta: -1 },
  { label: "+1", delta: 1 },
  { label: "+10", delta: 10 },
];

export function QuickRestockButtons({
  productId,
  currentStock,
}: QuickRestockButtonsProps) {
  const [isPending, startTransition] = useTransition();
  const [pendingKey, setPendingKey] = useState<string | null>(null);

  function handleAdjust(delta: number, key: string) {
    setPendingKey(key);
    startTransition(async () => {
      await adjustReadyStock(productId, delta);
      setPendingKey(null);
    });
  }

  function handleReset() {
    setPendingKey("reset");
    startTransition(async () => {
      await setReadyStockToZero(productId);
      setPendingKey(null);
    });
  }

  return (
    <div className="flex items-center gap-1">
      {QUICK_BUTTONS.map((btn) => {
        const wouldGoNegative = currentStock + btn.delta < 0;
        const isLoading = isPending && pendingKey === btn.label;
        return (
          <button
            key={btn.label}
            type="button"
            disabled={isPending || wouldGoNegative}
            onClick={() => handleAdjust(btn.delta, btn.label)}
            className={cn(
              "flex h-7 w-8 items-center justify-center rounded-lg",
              "font-display text-[11px] font-bold transition-colors",
              "disabled:cursor-not-allowed disabled:opacity-40",
              btn.delta > 0
                ? "bg-yumm-pink/10 text-yumm-pink hover:bg-yumm-pink/20"
                : "bg-surface-muted text-ink-muted hover:bg-neutral-200"
            )}
          >
            {isLoading ? <Loader2 size={12} className="animate-spin" /> : btn.label}
          </button>
        );
      })}
      <button
        type="button"
        disabled={isPending || currentStock === 0}
        onClick={handleReset}
        className={cn(
          "flex h-7 min-w-7 items-center justify-center rounded-lg px-2",
          "font-display text-[11px] font-bold transition-colors",
          "bg-yumm-coral/10 text-yumm-coral hover:bg-yumm-coral/20",
          "disabled:cursor-not-allowed disabled:opacity-40"
        )}
      >
        {isPending && pendingKey === "reset" ? (
          <Loader2 size={12} className="animate-spin" />
        ) : (
          "0"
        )}
      </button>
    </div>
  );
}
