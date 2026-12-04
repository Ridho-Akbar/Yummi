"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import type { ModalMessage } from "./BulkScheduleModal";
import { X } from "lucide-react";
import { ICON_SIZE } from "@/lib/icons";

interface BulkScheduleInputStageProps {
  startDate: string;
  endDate: string;
  isAvailable: boolean;
  note: string;
  isPending: boolean;
  message: ModalMessage | null;
  onStartDateChange: (v: string) => void;
  onEndDateChange: (v: string) => void;
  onAvailabilityChange: (v: boolean) => void;
  onNoteChange: (v: string) => void;
  onSubmit: () => void;
  onClose: () => void;
}

export function BulkScheduleInputStage({
  startDate,
  endDate,
  isAvailable,
  note,
  isPending,
  message,
  onStartDateChange,
  onEndDateChange,
  onAvailabilityChange,
  onNoteChange,
  onSubmit,
  onClose,
}: BulkScheduleInputStageProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  return (
    <>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {isEn ? "Set Date Range" : "Atur Rentang Tanggal"}
          </p>
          <h2 className="mt-1 font-display text-lg font-bold text-ink">
            {isEn
              ? "Close or open multiple dates"
              : "Tutup atau buka banyak tanggal"}
          </h2>
        </div>
        <button
          onClick={onClose}
          aria-label={isEn ? "Close" : "Tutup"}
          className="rounded-full p-2 text-ink-muted transition-colors hover:bg-surface-muted"
        >
          <X size={ICON_SIZE.md} />
        </button>
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <DateInput
            id="startDate"
            label={isEn ? "Start date" : "Dari tanggal"}
            value={startDate}
            onChange={onStartDateChange}
          />
          <DateInput
            id="endDate"
            label={isEn ? "End date" : "Sampai tanggal"}
            value={endDate}
            onChange={onEndDateChange}
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Status
          </p>
          <div className="grid grid-cols-2 gap-2">
            <StatusButton
              active={!isAvailable}
              activeClass="border-yumm-coral bg-yumm-coral/10 text-yumm-coral"
              label={isEn ? "Closed" : "Tutup"}
              onClick={() => onAvailabilityChange(false)}
            />
            <StatusButton
              active={isAvailable}
              activeClass="border-emerald-500 bg-yumm-mint/30 text-emerald-700 dark:text-emerald-300"
              label={isEn ? "Open" : "Buka"}
              onClick={() => onAvailabilityChange(true)}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="bulk-note"
            className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            {isEn ? "Note (optional)" : "Catatan (opsional)"}
          </label>
          <input
            id="bulk-note"
            type="text"
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            placeholder={
              isEn ? "Example: Holiday Break" : "Contoh: Libur Lebaran"
            }
            className="w-full rounded-yumm border border-border-subtle bg-surface px-4 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/60 focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20"
          />
        </div>

        <div className="rounded-yumm bg-surface-muted px-4 py-3 text-xs text-ink-muted">
          {isEn
            ? "Maximum 90 days per batch. If existing entries overlap this range, you will be asked to confirm."
            : "Maksimal 90 hari per sekali pengaturan. Kalau ada jadwal lama di rentang itu, kamu akan diminta konfirmasi."}
        </div>

        {message && <MessageText message={message} />}

        <div className="flex gap-2">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            disabled={isPending}
            className="flex-1"
          >
            {isEn ? "Cancel" : "Batal"}
          </Button>
          <Button
            type="button"
            onClick={onSubmit}
            disabled={isPending}
            className="flex-1"
          >
            {isPending
              ? isEn
                ? "Checking..."
                : "Memeriksa..."
              : isEn
                ? "Apply"
                : "Terapkan"}
          </Button>
        </div>
      </div>
    </>
  );
}

interface DateInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}

function DateInput({ id, label, value, onChange }: DateInputProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-semibold uppercase tracking-wide text-ink-muted"
      >
        {label}
      </label>
      <input
        id={id}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-yumm border border-border-subtle bg-surface px-4 py-2.5 font-body text-sm text-ink focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20"
      />
    </div>
  );
}

interface StatusButtonProps {
  active: boolean;
  activeClass: string;
  label: string;
  onClick: () => void;
}

function StatusButton({
  active,
  activeClass,
  label,
  onClick,
}: StatusButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-yumm border-2 px-4 py-3 font-display text-sm font-semibold transition-all",
        active
          ? activeClass
          : "border-border-subtle bg-surface-elevated text-ink-muted hover:border-yumm-pink/50"
      )}
    >
      {label}
    </button>
  );
}

export function MessageText({ message }: { message: ModalMessage }) {
  return (
    <p
      className={cn(
        "text-xs",
        message.type === "error"
          ? "text-yumm-coral"
          : "text-emerald-600 dark:text-emerald-400"
      )}
    >
      {message.text}
    </p>
  );
}
