"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Bell, Loader2, ShoppingBag, UserCog, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
  deleteAllNotifications,
} from "@/features/notifications/actions";
import type {
  AdminNotificationItem,
  NotificationType,
} from "@/features/notifications/types";

interface NotificationBellProps {
  notifications: AdminNotificationItem[];
  unreadCount: number;
  buttonClassName?: string;
}

const TYPE_ICONS: Record<NotificationType, typeof ShoppingBag> = {
  new_order: ShoppingBag,
  admin_promoted: UserCog,
  admin_demoted: UserCog,
  system: AlertTriangle,
};

const TYPE_COLORS: Record<NotificationType, string> = {
  new_order: "bg-yumm-pink/15 text-yumm-pink dark:text-[#F07A56]",
  admin_promoted: "bg-yumm-lilac/15 text-yumm-lilac",
  admin_demoted: "bg-yumm-coral/15 text-yumm-coral",
  system: "bg-amber-500/20 text-amber-700 dark:text-amber-300",
};

export function NotificationBell({
  notifications,
  buttonClassName,
}: NotificationBellProps) {
  const router = useRouter();
  const { locale } = useLanguage();
  const isId = locale === "id";
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [pendingAction, setPendingAction] = useState<string | null>(null);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());
  const [allRead, setAllRead] = useState(false);
  const [allDeleted, setAllDeleted] = useState(false);

  const localItems = useMemo(() => {
    if (allDeleted) return [];
    return notifications
      .filter((n) => !deletedIds.has(n.id))
      .map((n) =>
        allRead || readIds.has(n.id) ? { ...n, isRead: true } : n
      );
  }, [notifications, readIds, deletedIds, allRead, allDeleted]);

  useEffect(() => {
    if (!open) return;
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [open]);

  const currentUnread = localItems.filter((n) => !n.isRead).length;

  function handleRead(id: string) {
    setReadIds((prev) => new Set(prev).add(id));
    setPendingAction(`read:${id}`);
    startTransition(async () => {
      await markNotificationRead(id);
      setPendingAction(null);
    });
  }

  function handleMarkAllRead() {
    setAllRead(true);
    setPendingAction("markAll");
    startTransition(async () => {
      await markAllNotificationsRead();
      setPendingAction(null);
    });
  }

  function handleDelete(id: string) {
    setDeletedIds((prev) => new Set(prev).add(id));
    setPendingAction(`delete:${id}`);
    startTransition(async () => {
      await deleteNotification(id);
      setPendingAction(null);
    });
  }

  function handleDeleteAll() {
    setAllDeleted(true);
    setPendingAction("deleteAll");
    startTransition(async () => {
      await deleteAllNotifications();
      setPendingAction(null);
    });
  }

  function handleNavigate(item: AdminNotificationItem) {
    if (!item.isRead) handleRead(item.id);
    setPendingAction(`nav:${item.id}`);
    startTransition(() => {
      setOpen(false);
      if (item.linkUrl) router.push(item.linkUrl);
      setPendingAction(null);
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "relative flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated shadow-sm transition-transform hover:scale-105 active:scale-95 lg:h-10 lg:w-10 lg:shadow-md",
          buttonClassName
        )}
        aria-label={
          isId
            ? `Notifikasi${currentUnread > 0 ? `, ${currentUnread} baru` : ""}`
            : `Notifications${currentUnread > 0 ? `, ${currentUnread} unread` : ""}`
        }
      >
        <Bell size={18} className="text-ink lg:h-5 lg:w-5" strokeWidth={2.2} />
        {currentUnread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-yumm-coral px-1 font-mono text-[10px] font-bold text-white lg:h-5 lg:min-w-5">
            {currentUnread > 99 ? "99+" : currentUnread}
          </span>
        )}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1B1917]/55 backdrop-blur-md dark:bg-[#0D0C0B]/75"
          onClick={() => setOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-surface shadow-xl"
          >
            <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-surface-elevated px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="min-w-0">
                <h2 className="font-display text-base font-bold text-ink sm:text-lg">
                  {isId ? "Notifikasi" : "Notifications"}
                </h2>
                <p className="mt-0.5 text-[11px] text-ink-muted sm:text-xs">
                  {currentUnread > 0
                    ? isId
                      ? `${currentUnread} belum dibaca`
                      : `${currentUnread} unread`
                    : isId
                    ? "Semua sudah dibaca"
                    : "All caught up"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {localItems.length > 0 && currentUnread > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    disabled={isPending}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-1.5 font-display text-[11px] font-semibold text-yumm-pink transition-colors hover:bg-yumm-pink/10 disabled:opacity-50 sm:px-3 sm:text-xs dark:text-[#F07A56]"
                  >
                    {isPending && pendingAction === "markAll" && (
                      <Loader2 size={11} className="animate-spin" />
                    )}
                    {isPending && pendingAction === "markAll"
                      ? isId
                        ? "Menandai..."
                        : "Marking..."
                      : isId
                        ? "Tandai dibaca"
                        : "Mark read"}
                  </button>
                )}
                {localItems.length > 0 && (
                  <button
                    type="button"
                    onClick={handleDeleteAll}
                    disabled={isPending}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-1.5 font-display text-[11px] font-semibold text-yumm-coral transition-colors hover:bg-yumm-coral/10 disabled:opacity-50 sm:px-3 sm:text-xs"
                  >
                    {isPending && pendingAction === "deleteAll" && (
                      <Loader2 size={11} className="animate-spin" />
                    )}
                    {isPending && pendingAction === "deleteAll"
                      ? isId
                        ? "Menghapus..."
                        : "Clearing..."
                      : isId
                        ? "Hapus semua"
                        : "Clear all"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={isId ? "Tutup" : "Close"}
                  className="rounded-xl p-1.5 text-ink-muted transition-colors hover:bg-surface-muted sm:p-2"
                >
                  <X size={ICON_SIZE.md} />
                </button>
              </div>
            </header>

            <div className="scrollbar-yumm flex-1 overflow-y-auto">
              {localItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-muted">
                    <Bell size={28} className="text-ink-muted" />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold text-ink">
                    {isId ? "Tidak ada notifikasi" : "No notifications"}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    {isId
                      ? "Aktivitas terbaru akan muncul di sini."
                      : "Recent kitchen updates will appear here."}
                  </p>
                </div>
              ) : (
                <div className="space-y-2 p-5">
                  {localItems.map((n) => {
                    const Icon = TYPE_ICONS[n.type] ?? AlertTriangle;
                    const colorClass =
                      TYPE_COLORS[n.type] ?? "bg-surface-muted text-ink-muted";
                    return (
                      <div
                        key={n.id}
                        className={cn(
                          "group relative rounded-2xl border border-border-subtle bg-surface-elevated p-3.5",
                          "transition-colors hover:border-yumm-pink/40",
                          !n.isRead && "bg-yumm-pink/[0.04]"
                        )}
                      >
                        <div className="flex gap-3">
                          <span
                            className={cn(
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                              colorClass
                            )}
                          >
                            <Icon size={16} strokeWidth={2.2} />
                          </span>
                          <div className="min-w-0 flex-1 pr-6">
                            <div className="flex items-center gap-2">
                              <p className="truncate font-display text-sm font-semibold text-ink">
                                {n.title}
                              </p>
                              {!n.isRead && (
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-yumm-pink" />
                              )}
                            </div>
                            {n.body && (
                              <p className="mt-0.5 line-clamp-2 text-xs text-ink-muted">
                                {n.body}
                              </p>
                            )}
                            <p className="mt-1 text-[10px] text-ink-muted">
                              {new Date(n.createdAt).toLocaleString(
                                isId ? "id-ID" : "en-US",
                                {
                                  day: "numeric",
                                  month: "short",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </p>
                            {n.linkUrl && (
                              <button
                                type="button"
                                disabled={isPending}
                                onClick={() => handleNavigate(n)}
                                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-yumm-pink underline-offset-4 hover:underline disabled:opacity-60 dark:text-[#F07A56]"
                              >
                                {isPending && pendingAction === `nav:${n.id}` && (
                                  <Loader2 size={11} className="animate-spin" />
                                )}
                                {isId ? "Lihat →" : "Open →"}
                              </button>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => handleDelete(n.id)}
                          aria-label={isId ? "Hapus" : "Delete"}
                          className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-lg text-ink-muted opacity-0 transition-all hover:bg-surface-muted focus:opacity-100 disabled:opacity-50 group-hover:opacity-100"
                        >
                          {isPending && pendingAction === `delete:${n.id}` ? (
                            <Loader2 size={12} className="animate-spin" />
                          ) : (
                            <X size={12} strokeWidth={2.5} />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}