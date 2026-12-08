"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Loader2, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { updateDailyCapacity } from "@/features/products/actions";

interface InlineCapacityEditorProps {
  productId: string;
  dailyCapacity: number;
  usedToday: number;
  compact?: boolean;
}

export function InlineCapacityEditor({
  productId,
  dailyCapacity,
  usedToday,
  compact = false,
}: InlineCapacityEditorProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(String(dailyCapacity));
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  function handleStep(delta: number) {
    const next = Math.max(0, dailyCapacity + delta);
    if (next === dailyCapacity) return;
    startTransition(async () => {
      await updateDailyCapacity(productId, next);
    });
  }

  function handleSave() {
    const num = parseInt(value, 10);
    if (isNaN(num) || num < 0 || num === dailyCapacity) {
      setIsEditing(false);
      setValue(String(dailyCapacity));
      return;
    }

    setIsEditing(false);
    startTransition(async () => {
      const res = await updateDailyCapacity(productId, num);
      if (res.error) {
        setValue(String(dailyCapacity));
      }
    });
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setIsEditing(false);
      setValue(String(dailyCapacity));
    }
  }

  const remaining = Math.max(dailyCapacity - usedToday, 0);
  const ratio = dailyCapacity > 0 ? usedToday / dailyCapacity : 0;
  const isClosed = dailyCapacity === 0;
  const isFull = dailyCapacity > 0 && remaining === 0;
  const isNearFull = dailyCapacity > 0 && ratio >= 0.8 && !isFull;

  return (
    <div className="space-y-1">
      {isPending ? (
        <div
          className={cn(
            "flex items-center justify-center rounded-yumm border border-border-subtle bg-surface-muted",
            compact ? "h-7 w-[92px]" : "h-8 w-[112px]"
          )}
        >
          <Loader2 size={13} className="animate-spin text-yumm-pink" />
        </div>
      ) : (
        <div
          className={cn(
            "flex items-center justify-between rounded-yumm border border-border-subtle bg-surface-elevated p-0.5",
            compact ? "h-7 w-[96px]" : "h-8 w-[112px]"
          )}
        >
          <button
            type="button"
            onClick={() => handleStep(-5)}
            disabled={dailyCapacity <= 0}
            title={isEn ? "Decrease daily quota by 5" : "Kurangi kuota harian 5"}
            className="flex h-full w-6 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <Minus size={12} strokeWidth={2.5} />
          </button>

          {isEditing ? (
            <input
              ref={inputRef}
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onBlur={handleSave}
              onKeyDown={handleKeyDown}
              className="h-full w-11 appearance-none bg-transparent text-center font-display text-xs font-bold text-ink outline-none sm:text-sm [&::-webkit-inner-spin-button]:appearance-none"
              min={0}
            />
          ) : (
            <button
              type="button"
              onClick={() => {
                setValue(String(dailyCapacity));
                setIsEditing(true);
              }}
              className={cn(
                "h-full flex-1 rounded-md px-1 font-display text-xs font-bold tabular-nums transition-colors hover:bg-surface-muted sm:text-sm",
                isClosed ? "text-ink-muted" : isFull ? "text-yumm-coral" : "text-ink"
              )}
              title={
                isEn
                  ? "Click to set daily portion quota"
                  : "Klik untuk ubah batas porsi per hari"
              }
            >
              {dailyCapacity}
            </button>
          )}

          <button
            type="button"
            onClick={() => handleStep(5)}
            title={isEn ? "Increase daily quota by 5" : "Tambah kuota harian 5"}
            className="flex h-full w-6 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-muted hover:text-yumm-pink"
          >
            <Plus size={12} strokeWidth={2.5} />
          </button>
        </div>
      )}

      <p
        className={cn(
          "font-mono text-[10px] leading-tight tabular-nums",
          isClosed
            ? "text-ink-muted"
            : isFull
            ? "font-semibold text-yumm-coral"
            : isNearFull
            ? "font-semibold text-amber-600 dark:text-amber-300"
            : "text-ink-muted"
        )}
      >
        {isClosed
          ? isEn
            ? "PO paused"
            : "PO tutup"
          : isFull
          ? isEn
            ? `Today: full (${usedToday}/${dailyCapacity})`
            : `Hari ini: penuh (${usedToday}/${dailyCapacity})`
          : isEn
          ? `Today: ${remaining} left (${usedToday}/${dailyCapacity})`
          : `Hari ini: sisa ${remaining} (${usedToday}/${dailyCapacity})`}
      </p>
    </div>
  );
}
