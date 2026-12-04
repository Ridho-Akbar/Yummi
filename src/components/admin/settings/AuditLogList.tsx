import { History } from "lucide-react";
import type { SettingsAuditLog } from "@/features/site/audit-queries";

interface AuditLogListProps {
  logs: SettingsAuditLog[];
}

const KEY_LABELS: Record<string, string> = {
  store_info: "Info Toko",
  hero: "Hero Section",
  why_choose: "Kenapa Pilih Kami",
  how_to_order: "Cara Pesan",
  whatsapp: "Konfigurasi WhatsApp",
  footer: "Footer",
  homepage_config: "Konfigurasi Homepage",
  order_access: "Sandi Akses Order",
};

const ACTION_LABELS: Record<string, string> = {
  update: "diperbarui",
  update_password: "sandi diperbarui",
  create: "dibuat",
  delete: "dihapus",
};

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AuditLogList({ logs }: AuditLogListProps) {
  if (logs.length === 0) {
    return (
      <div className="rounded-yumm border border-dashed border-border-subtle px-4 py-8 text-center">
        <p className="text-sm text-ink-muted">
          Belum ada riwayat perubahan pengaturan.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {logs.map((log) => {
        const keyLabel = KEY_LABELS[log.key] ?? log.key;
        const actionLabel = ACTION_LABELS[log.action] ?? log.action;
        const actorName =
          log.changedByName ?? log.changedByEmail ?? "Tidak diketahui";

        return (
          <div
            key={log.id}
            className="flex min-w-0 items-start gap-2.5 rounded-yumm border border-border-subtle bg-surface-elevated px-3.5 py-2.5 sm:gap-3 sm:px-4 sm:py-3"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yumm-lilac/15 text-yumm-lilac sm:h-7 sm:w-7">
              <History size={13} strokeWidth={2.5} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
                <p className="break-words text-xs text-ink sm:text-sm">
                  <span className="font-display font-semibold">{keyLabel}</span>{" "}
                  <span className="text-ink-muted">{actionLabel}</span>
                </p>
                <span className="shrink-0 text-[10px] text-ink-muted sm:text-[11px]">
                  {formatDateTime(log.createdAt)}
                </span>
              </div>
              <p className="mt-0.5 truncate text-[11px] text-ink-muted sm:text-xs">
                oleh <span className="font-medium">{actorName}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
