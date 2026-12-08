import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CalendarClock, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import { AdminRemindersContentSkeleton } from "@/components/ui/PageSkeleton";
import { getLocale } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/types";
import {
  getAdminReminders,
  countReminders,
} from "@/features/reminders/queries";
import type {
  ReminderCategory,
  ReminderSeverity,
} from "@/features/reminders/types";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Pengingat — Admin" : "Reminders — Admin",
  };
}

const CATEGORY_META_BY_LOCALE = {
  en: {
    "h+": {
      label: "Overdue",
      description: "Orders past their scheduled event date needing follow-up",
      dotColor: "bg-yumm-coral",
    },
    h: {
      label: "Today",
      description: "Orders scheduled for delivery today",
      dotColor: "bg-yumm-pink",
    },
    "h-1": {
      label: "Tomorrow",
      description: "Orders scheduled for tomorrow",
      dotColor: "bg-yumm-lilac",
    },
    "h-2": {
      label: "In 2 days",
      description: "Orders coming up in 2 days",
      dotColor: "bg-neutral-300",
    },
  },
  id: {
    "h+": {
      label: "Sudah lewat",
      description:
        "Pesanan yang tanggalnya sudah terlewat dan perlu tindak lanjut",
      dotColor: "bg-yumm-coral",
    },
    h: {
      label: "Hari ini",
      description: "Pesanan yang acaranya hari ini",
      dotColor: "bg-yumm-pink",
    },
    "h-1": {
      label: "Besok",
      description: "Pesanan yang acaranya besok",
      dotColor: "bg-yumm-lilac",
    },
    "h-2": {
      label: "2 hari lagi",
      description: "Pesanan yang acaranya 2 hari lagi",
      dotColor: "bg-neutral-300",
    },
  },
} satisfies Record<
  "en" | "id",
  Record<ReminderCategory, { label: string; description: string; dotColor: string }>
>;

const CATEGORY_ORDER: ReminderCategory[] = ["h", "h+", "h-1", "h-2"];

const FEATURED_CATEGORY: ReminderCategory = "h";

const SEVERITY_ICONS: Record<ReminderSeverity, typeof Clock> = {
  info: Clock,
  warning: AlertTriangle,
  urgent: AlertTriangle,
};

const SEVERITY_COLORS: Record<ReminderSeverity, string> = {
  info: "text-ink-muted",
  warning: "text-yumm-lemon",
  urgent: "text-yumm-coral",
};

export default async function AdminRemindersPage() {
  const locale = await getLocale();
  const isId = locale === "id";

  return (
    <div className="space-y-4 sm:space-y-6">
      <header>
        <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
          {isId ? "Pengingat" : "Reminders"}
        </h1>
        <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
          {isId
            ? "Pengingat otomatis berdasarkan tanggal acara. Diperbarui setiap hari pada pukul 00:00."
            : "Automated reminders grouped by event date. Refreshes daily at midnight."}
        </p>
      </header>

      <Suspense fallback={<AdminRemindersContentSkeleton />}>
        <RemindersContent locale={locale} />
      </Suspense>
    </div>
  );
}

async function RemindersContent({ locale }: { locale: Locale }) {
  const reminders = await getAdminReminders();
  const isId = locale === "id";
  const categoryMeta = CATEGORY_META_BY_LOCALE[locale];
  const totalCount = countReminders(reminders);
  const todayCount = reminders.h.length;

  return (
    <>
      {totalCount === 0 ? (
        <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-yumm-mint/30 sm:h-16 sm:w-16">
            <CheckCircle2
              size={24}
              className="text-emerald-700 dark:text-emerald-300"
            />
          </div>
          <p className="mt-3 font-display text-sm font-semibold text-ink sm:mt-4 sm:text-base">
            {isId ? "Semua beres!" : "All caught up!"}
          </p>
          <p className="mt-1 text-xs text-ink-muted sm:text-sm">
            {isId
              ? "Tidak ada pengingat yang perlu ditindaklanjuti hari ini."
              : "No pending reminders require action today."}
          </p>
        </div>
      ) : (
        <div className="space-y-5 sm:space-y-6">
          {CATEGORY_ORDER.map((cat) => {
            const items = reminders[cat];
            if (items.length === 0) return null;

            const meta = categoryMeta[cat];
            const isFeatured = cat === FEATURED_CATEGORY;

            return (
              <section
                key={cat}
                className={cn(
                  "space-y-2.5 sm:space-y-3",
                  isFeatured &&
                    "rounded-yumm-lg border-2 border-yumm-pink/30 bg-yumm-pink/[0.04] p-3.5 sm:p-5"
                )}
              >
                <header className="flex items-center gap-2.5 sm:gap-3">
                  {isFeatured && (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yumm-pink text-white sm:h-9 sm:w-9">
                      <CalendarClock size={16} strokeWidth={2.5} />
                    </span>
                  )}
                  {!isFeatured && (
                    <span
                      className={cn(
                        "h-2.5 w-2.5 shrink-0 rounded-full",
                        meta.dotColor
                      )}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <h2
                      className={cn(
                        "font-display font-bold text-ink",
                        isFeatured ? "text-base sm:text-xl" : "text-sm sm:text-base"
                      )}
                    >
                      {meta.label}{" "}
                      <span
                        className={cn(
                          "font-normal",
                          isFeatured
                            ? "text-yumm-pink dark:text-[#F07A56]"
                            : "text-ink-muted"
                        )}
                      >
                        · {items.length}
                      </span>
                    </h2>
                    <p className="mt-0.5 text-[11px] text-ink-muted sm:text-xs">
                      {meta.description}
                    </p>
                  </div>
                </header>

                <div className="grid gap-2 sm:grid-cols-2">
                  {items.map((r) => {
                    const Icon = SEVERITY_ICONS[r.severity];
                    return (
                      <Link
                        key={r.key}
                        href={`/admin/orders/${r.orderCode}`}
                        className={cn(
                          "group min-w-0 rounded-yumm-lg border bg-surface-elevated p-3.5 shadow-sm transition-all hover:shadow-md sm:p-4",
                          isFeatured
                            ? "border-yumm-pink/30 hover:border-yumm-pink"
                            : "border-border-subtle hover:border-yumm-pink"
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="truncate font-mono text-[10px] font-semibold text-ink-muted">
                            {r.orderCode}
                          </p>
                          <Icon
                            size={ICON_SIZE.sm}
                            className={cn(
                              "shrink-0",
                              SEVERITY_COLORS[r.severity],
                              r.severity === "urgent" && "animate-pulse"
                            )}
                            strokeWidth={2.5}
                          />
                        </div>
                        <p className="mt-1.5 truncate font-display text-xs font-semibold text-ink sm:mt-2 sm:text-sm">
                          {r.customerName}
                        </p>
                        <p className="mt-1 break-words text-[11px] text-ink-muted sm:text-xs">
                          {r.message}
                        </p>
                        <p className="mt-1.5 text-[10px] text-ink-muted sm:mt-2">
                          {isId ? "Acara" : "Event"}:{" "}
                          {new Date(r.orderDate).toLocaleDateString(
                            isId ? "id-ID" : "en-US",
                            {
                              weekday: "long",
                              day: "numeric",
                              month: "long",
                            }
                          )}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {todayCount > 0 && (
        <p className="text-center text-xs text-ink-muted">
          {isId
            ? `Ada ${todayCount} pesanan yang perlu ditangani hari ini.`
            : `${todayCount} order(s) scheduled for handling today.`}
        </p>
      )}
    </>
  );
}