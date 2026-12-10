"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const COOKIE_NAME = "yumm_order_view";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

interface OrderViewTabsProps {
  current: "calendar" | "list";
}

export function OrderViewTabs({ current }: OrderViewTabsProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale } = useLanguage();
  const isId = locale === "id";
  const [isPending, startTransition] = useTransition();
  const [pendingView, setPendingView] = useState<"calendar" | "list" | null>(
    null
  );

  function switchView(view: "calendar" | "list", href: string) {
    if (typeof document !== "undefined") {
      const isHttps = window.location.protocol === "https:";
      document.cookie = `${COOKIE_NAME}=${view};path=/;max-age=${COOKIE_MAX_AGE};${
        isHttps ? "SameSite=None;Secure;Partitioned" : "SameSite=Lax"
      }`;
    }
    setPendingView(view);
    startTransition(() => {
      router.push(href);
    });
  }

  const calendarParams = new URLSearchParams();
  const y = searchParams.get("year");
  const m = searchParams.get("month");
  if (y) calendarParams.set("year", y);
  if (m) calendarParams.set("month", m);

  const listParams = new URLSearchParams();
  listParams.set("view", "list");
  const q = searchParams.get("q");
  const status = searchParams.get("status");
  const date = searchParams.get("date");
  if (q) listParams.set("q", q);
  if (status) listParams.set("status", status);
  if (date) listParams.set("date", date);

  const calendarHref = calendarParams.toString()
    ? `${pathname}?${calendarParams}`
    : pathname;
  const listHref = `${pathname}?${listParams}`;

  return (
    <div className="inline-flex rounded-yumm border border-border-subtle bg-surface-elevated p-1">
      <TabButton
        active={current === "calendar"}
        loading={isPending && pendingView === "calendar"}
        disabled={isPending}
        onClick={() => switchView("calendar", calendarHref)}
      >
        {isId ? "Kalender" : "Calendar"}
      </TabButton>
      <TabButton
        active={current === "list"}
        loading={isPending && pendingView === "list"}
        disabled={isPending}
        onClick={() => switchView("list", listHref)}
      >
        {isId ? "Daftar" : "List"}
      </TabButton>
    </div>
  );
}

interface TabButtonProps {
  active: boolean;
  loading: boolean;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function TabButton({
  active,
  loading,
  disabled,
  onClick,
  children,
}: TabButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-yumm px-3.5 py-1.5 font-display text-xs font-semibold transition-colors disabled:opacity-70 sm:px-5 sm:py-2 sm:text-sm",
        active
          ? "bg-yumm-pink text-white"
          : "text-ink-muted hover:bg-surface-muted hover:text-ink"
      )}
    >
      {loading && <Loader2 size={13} className="shrink-0 animate-spin" />}
      {children}
    </button>
  );
}