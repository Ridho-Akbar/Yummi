"use client";

import { History } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { SettingsAuditLog } from "@/features/site/audit-queries";

interface AuditLogListProps {
  logs: SettingsAuditLog[];
}

export function AuditLogList({ logs }: AuditLogListProps) {
  const { locale } = useLanguage();
  const isId = locale === "id";

  const keyLabels: Record<string, string> = isId
    ? {
        store_info: "Info Toko",
        hero: "Bagian Hero",
        why_choose: "Kenapa Pilih Kami",
        how_to_order: "Cara Pesan",
        testimonials: "Testimoni",
        whatsapp: "Konfigurasi WhatsApp",
        footer: "Footer",
        homepage_config: "Konfigurasi Homepage",
        order_access: "Sandi Akses Order",
      }
    : {
        store_info: "Store Info",
        hero: "Hero Section",
        why_choose: "Why Choose Us",
        how_to_order: "How to Order",
        testimonials: "Testimonials",
        whatsapp: "WhatsApp Config",
        footer: "Footer",
        homepage_config: "Homepage Config",
        order_access: "Order Access Passcode",
      };

  const actionLabels: Record<string, string> = isId
    ? {
        update: "diperbarui",
        update_password: "sandi diperbarui",
        create: "dibuat",
        delete: "dihapus",
      }
    : {
        update: "updated",
        update_password: "passcode updated",
        create: "created",
        delete: "deleted",
      };

  if (logs.length === 0) {
    return (
      <div className="rounded-yumm border border-dashed border-border-subtle px-4 py-8 text-center">
        <p className="text-sm text-ink-muted">
          {isId
            ? "Belum ada riwayat perubahan pengaturan."
            : "No settings changes recorded yet."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {logs.map((log) => {
        const keyLabel = keyLabels[log.key] ?? log.key;
        const actionLabel = actionLabels[log.action] ?? log.action;
        const actorName =
          log.changedByName ??
          log.changedByEmail ??
          (isId ? "Tidak diketahui" : "Unknown");

        const dateLabel = new Date(log.createdAt).toLocaleString(
          isId ? "id-ID" : "en-US",
          {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }
        );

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
                  {dateLabel}
                </span>
              </div>
              <p className="mt-0.5 truncate text-[11px] text-ink-muted sm:text-xs">
                {isId ? "oleh" : "by"}{" "}
                <span className="font-medium">{actorName}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
