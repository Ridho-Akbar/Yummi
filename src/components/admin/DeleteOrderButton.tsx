"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  deleteOrder,
  type DeleteOrderState,
} from "@/features/orders/update-actions";

interface DeleteOrderButtonProps {
  orderId: string;
}

const initialState: DeleteOrderState = {};

export function DeleteOrderButton({ orderId }: DeleteOrderButtonProps) {
  const [confirming, setConfirming] = useState(false);
  const [state, formAction] = useActionState(deleteOrder, initialState);
  const { locale } = useLanguage();
  const isId = locale === "id";

  if (!confirming) {
    return (
      <Button
        type="button"
        variant="ghost"
        onClick={() => setConfirming(true)}
        className="w-full border border-yumm-coral/40 text-yumm-coral hover:bg-yumm-coral/10"
      >
        {isId ? "Hapus pesanan" : "Delete order"}
      </Button>
    );
  }

  return (
    <div className="space-y-3 rounded-yumm border border-yumm-coral/40 bg-yumm-coral/5 p-4">
      <p className="text-sm text-ink">
        {isId
          ? "Pesanan ini akan dihapus dari daftar. Data tetap tersimpan di database untuk audit."
          : "This order will be moved to Trash. Records remain archived for audit."}
      </p>
      {state.error && (
        <p className="text-xs text-yumm-coral">{state.error}</p>
      )}
      <form action={formAction} className="flex gap-2">
        <input type="hidden" name="orderId" value={orderId} />
        <Button
          type="button"
          variant="ghost"
          onClick={() => setConfirming(false)}
          className="flex-1"
        >
          {isId ? "Batal" : "Cancel"}
        </Button>
        <ConfirmSubmit
          deletingLabel={isId ? "Menghapus..." : "Deleting..."}
          confirmLabel={isId ? "Ya, hapus" : "Yes, delete"}
        />
      </form>
    </div>
  );
}

function ConfirmSubmit({
  deletingLabel,
  confirmLabel,
}: {
  deletingLabel: string;
  confirmLabel: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="flex-1 bg-yumm-coral hover:bg-yumm-coral/80"
    >
      {pending ? deletingLabel : confirmLabel}
    </Button>
  );
}