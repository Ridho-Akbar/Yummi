"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Truck,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  updateOrderStatus,
  type UpdateStatusState,
} from "@/features/orders/status-actions";
import {
  orderStatuses,
  type OrderStatus,
} from "@/features/orders/status-schema";

interface StatusChangerProps {
  orderId: string;
  currentStatus: OrderStatus;
}

const STATUS_ICONS: Record<OrderStatus, typeof Clock> = {
  pending: Clock,
  confirmed: CheckCircle2,
  done: Truck,
  cancelled: XCircle,
};

const STATUS_STYLES: Record<
  OrderStatus,
  { active: string; inactive: string }
> = {
  pending: {
    active: "border-yumm-coral bg-yumm-coral/10 text-yumm-coral",
    inactive:
      "border-border-subtle bg-surface-elevated text-ink-muted hover:border-yumm-coral hover:text-yumm-coral",
  },
  confirmed: {
    active: "border-yumm-lilac bg-yumm-lilac/15 text-yumm-lilac",
    inactive:
      "border-border-subtle bg-surface-elevated text-ink-muted hover:border-yumm-lilac hover:text-yumm-lilac",
  },
  done: {
    active:
      "border-emerald-500 bg-yumm-mint/30 text-emerald-700 dark:text-emerald-300",
    inactive:
      "border-border-subtle bg-surface-elevated text-ink-muted hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300",
  },
  cancelled: {
    active: "border-border-subtle bg-surface-muted text-ink",
    inactive:
      "border-border-subtle bg-surface-elevated text-ink-muted hover:border-ink-muted hover:text-ink",
  },
};

const initialState: UpdateStatusState = {};

export function StatusChanger({
  orderId,
  currentStatus,
}: StatusChangerProps) {
  const [state, formAction] = useActionState(
    updateOrderStatus,
    initialState
  );
  const { locale } = useLanguage();
  const isId = locale === "id";

  const statusLabels: Record<OrderStatus, string> = isId
    ? {
        pending: "Pending",
        confirmed: "Dikonfirmasi",
        done: "Selesai",
        cancelled: "Dibatalkan",
      }
    : {
        pending: "Pending",
        confirmed: "Confirmed",
        done: "Done",
        cancelled: "Cancelled",
      };

  return (
    <form action={formAction} className="space-y-3">
      <input type="hidden" name="orderId" value={orderId} />

      <p className="font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">
        {isId ? "Ubah status" : "Change status"}
      </p>

      <div className="grid grid-cols-2 gap-2">
        {orderStatuses.map((status) => (
          <StatusButton
            key={status}
            status={status}
            label={statusLabels[status]}
            processingLabel={isId ? "Memproses..." : "Updating..."}
            isActive={currentStatus === status}
          />
        ))}
      </div>

      {state.error && (
        <p className="text-xs text-yumm-coral">{state.error}</p>
      )}
      {state.success && (
        <p className="text-xs text-emerald-600 dark:text-emerald-400">
          {state.success}
        </p>
      )}
    </form>
  );
}

interface StatusButtonProps {
  status: OrderStatus;
  label: string;
  processingLabel: string;
  isActive: boolean;
}

function StatusButton({
  status,
  label,
  processingLabel,
  isActive,
}: StatusButtonProps) {
  const { pending, data } = useFormStatus();

  const isThisButtonSubmitting =
    pending && data?.get("status") === status;
  const disabled = isActive || pending;

  const Icon = STATUS_ICONS[status];
  const styles = STATUS_STYLES[status];

  return (
    <button
      type="submit"
      name="status"
      value={status}
      disabled={disabled}
      className={cn(
        "relative flex items-center justify-center gap-2 rounded-yumm border-2 px-3 py-2.5",
        "font-display text-xs font-semibold transition-all duration-150",
        isActive ? styles.active : styles.inactive,
        disabled && !isThisButtonSubmitting && "cursor-not-allowed opacity-50",
        isThisButtonSubmitting && "opacity-100"
      )}
    >
      {isThisButtonSubmitting ? (
        <>
          <Loader2
            size={ICON_SIZE.sm}
            className="animate-spin"
            strokeWidth={2.5}
          />
          <span>{processingLabel}</span>
        </>
      ) : (
        <>
          <Icon size={ICON_SIZE.sm} strokeWidth={2.5} />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}