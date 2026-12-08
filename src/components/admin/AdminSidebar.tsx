"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SmartLink } from "@/components/navigation/SmartLink";
import { useState, useSyncExternalStore } from "react";
import { useFormStatus } from "react-dom";
import {
  LayoutDashboard,
  Receipt,
  Package,
  CalendarDays,
  BarChart3,
  Users,
  CalendarClock,
  Settings,
  Menu,
  X,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  BookOpen,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import { signOut } from "@/features/auth/actions";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { BrandLogoMark } from "@/components/brand/BrandLogo";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { CurrentUser } from "@/lib/auth";

const COLLAPSE_STORAGE_KEY = "admin-sidebar-collapsed";

function subscribeCollapsed(callback: () => void) {
  window.addEventListener("yumm-sidebar-collapse", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("yumm-sidebar-collapse", callback);
    window.removeEventListener("storage", callback);
  };
}

function getCollapsedSnapshot() {
  try {
    return localStorage.getItem(COLLAPSE_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getCollapsedServerSnapshot() {
  return false;
}

interface AdminSidebarProps {
  user: CurrentUser;
  reminderCount: number;
  storeName: string;
  logoUrl?: string | null;
}

interface NavItem {
  href: string;
  label: string;
  Icon: typeof LayoutDashboard;
  badge?: number;
}

export function AdminSidebar({
  user,
  reminderCount,
  storeName,
  logoUrl,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pendingTarget, setPendingTarget] = useState<{
    href: string;
    fromPath: string;
  } | null>(null);
  const { dict, locale } = useLanguage();
  const collapsed = useSyncExternalStore(
    subscribeCollapsed,
    getCollapsedSnapshot,
    getCollapsedServerSnapshot
  );

  const pendingHref =
    pendingTarget && pendingTarget.fromPath === pathname
      ? pendingTarget.href
      : null;

  const toggleCollapsed = () => {
    const next = !collapsed;
    try {
      localStorage.setItem(COLLAPSE_STORAGE_KEY, next ? "1" : "0");
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event("yumm-sidebar-collapse"));
  };

  const openMobileDrawer = () => {
    try {
      localStorage.setItem(COLLAPSE_STORAGE_KEY, "0");
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event("yumm-sidebar-collapse"));
    setOpen((v) => !v);
  };

  const navItems: NavItem[] = [
    { href: "/admin", label: dict.admin.nav.dashboard, Icon: LayoutDashboard },
    { href: "/admin/orders", label: dict.admin.nav.orders, Icon: Receipt },
    { href: "/admin/products", label: dict.admin.nav.products, Icon: Package },
    { href: "/admin/schedule", label: dict.admin.nav.schedule, Icon: CalendarDays },
    { href: "/admin/reports", label: dict.admin.nav.reports, Icon: BarChart3 },
    { href: "/admin/users", label: dict.admin.nav.users, Icon: Users },
    {
      href: "/admin/reminders",
      label: dict.admin.nav.reminders,
      Icon: CalendarClock,
      badge: reminderCount,
    },
    { href: "/admin/settings", label: dict.admin.nav.settings, Icon: Settings },
    { href: "/admin/guide", label: dict.admin.nav.guide, Icon: BookOpen },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 w-full shrink-0 items-center justify-between gap-2 border-b border-border-subtle bg-surface-elevated/95 px-3 pr-14 backdrop-blur-md lg:hidden">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={openMobileDrawer}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink transition-transform duration-200 ease-out active:scale-95"
            aria-label={open ? dict.admin.closeMenu : dict.admin.openMenu}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
          <Link
            href="/admin"
            className="inline-flex min-w-0 items-center gap-2 truncate font-display text-base font-bold text-ink"
            title={storeName}
          >
            <BrandLogoMark
              storeName={storeName}
              logoUrl={logoUrl}
              sizeClassName="h-6 w-6"
            />
            <span className="truncate">{storeName}</span>
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <LanguageToggle compact />
          <ThemeToggle />
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-[#1B1917]/55 backdrop-blur-sm dark:bg-[#0D0C0B]/75 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex flex-col border-r border-border-subtle bg-surface-elevated",
          "transition-[width,transform] duration-300 ease-in-out",
          "lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
          collapsed ? "w-[72px]" : "w-64"
        )}
      >
        <div
          className={cn(
            "flex items-center overflow-hidden border-b border-border-subtle transition-[padding] duration-300 ease-in-out",
            collapsed ? "px-2 py-5" : "px-5 py-5"
          )}
        >
          <div
            className={cn(
              "grid min-w-0 transition-[grid-template-columns,opacity] duration-300 ease-in-out",
              collapsed
                ? "grid-cols-[0fr] opacity-0"
                : "flex-1 grid-cols-[1fr] opacity-100"
            )}
          >
            <div className="overflow-hidden">
              <Link
                href="/"
                className="flex items-center gap-2 truncate font-display text-xl font-bold text-ink"
                title={storeName}
                onClick={() => setOpen(false)}
              >
                <BrandLogoMark storeName={storeName} logoUrl={logoUrl} />
                <span className="truncate">{storeName}</span>
              </Link>
              <p className="mt-1 whitespace-nowrap text-xs text-ink-muted">
                {dict.admin.panelSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleCollapsed}
            className={cn(
              "group ml-auto hidden shrink-0 rounded-xl p-1.5 lg:block",
              "transition-colors duration-200",
              "text-ink-muted hover:bg-surface-muted hover:text-yumm-pink dark:hover:text-[#F07A56]"
            )}
            aria-label={collapsed ? dict.admin.expand : dict.admin.collapse}
            title={collapsed ? dict.admin.expand : dict.admin.collapse}
          >
            <span className="block transition-transform duration-200 ease-out group-hover:scale-110 group-active:scale-90">
              {collapsed ? (
                <PanelLeftOpen size={ICON_SIZE.md} strokeWidth={2} />
              ) : (
                <PanelLeftClose size={ICON_SIZE.md} strokeWidth={2} />
              )}
            </span>
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto overflow-x-hidden px-2 py-4">
          {navItems.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            const isLoading = pendingHref === item.href && !active;
            return (
              <SidebarLink
                key={item.href}
                item={item}
                active={active}
                isLoading={isLoading}
                collapsed={collapsed}
                onNavigate={() => {
                  if (!active) {
                    setPendingTarget({ href: item.href, fromPath: pathname });
                  }
                  setOpen(false);
                }}
              />
            );
          })}
        </nav>

        <div
          className={cn(
            "overflow-hidden border-t border-border-subtle transition-[padding] duration-300 ease-in-out",
            collapsed ? "p-2" : "p-4"
          )}
        >
          {collapsed ? (
            <div className="flex flex-col items-center gap-2">
              <LanguageToggle compact />
              <ThemeToggle />
              <UserAvatar user={user} title={user.displayName ?? "Admin"} />
              <form action={signOut}>
                <SignOutButton collapsed label={dict.admin.signOut} />
              </form>
            </div>
          ) : (
            <>
              <div className="mb-3 flex items-center justify-between gap-2 px-1">
                <div className="flex min-w-0 items-center gap-2">
                  <UserAvatar user={user} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-semibold text-ink">
                      {user.displayName ?? "Admin"}
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {user.email}
                    </p>
                  </div>
                </div>
                <ThemeToggle />
              </div>
              <div className="mb-2.5 flex items-center justify-between px-1">
                <span className="text-[11px] font-medium text-ink-muted">
                  {locale === "id" ? "Bahasa" : "Language"}
                </span>
                <LanguageToggle compact />
              </div>
              <form action={signOut}>
                <SignOutButton
                  collapsed={false}
                  label={dict.admin.signOut}
                  pendingLabel={locale === "id" ? "Keluar..." : "Signing out..."}
                />
              </form>
            </>
          )}
        </div>
      </aside>
    </>
  );
}

function SignOutButton({
  collapsed,
  label,
  pendingLabel,
}: {
  collapsed: boolean;
  label: string;
  pendingLabel?: string;
}) {
  const { pending } = useFormStatus();
  if (collapsed) {
    return (
      <button
        type="submit"
        disabled={pending}
        className="group rounded-xl p-1.5 text-yumm-coral transition-colors duration-200 hover:bg-surface-muted disabled:opacity-60"
        aria-label={label}
        title={label}
      >
        {pending ? (
          <Loader2 size={ICON_SIZE.md} className="animate-spin" />
        ) : (
          <LogOut
            size={ICON_SIZE.md}
            className="transition-transform duration-200 ease-out group-hover:scale-110 group-active:scale-90"
          />
        )}
      </button>
    );
  }
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center gap-2 rounded-xl px-4 py-2 text-left text-sm font-medium text-yumm-coral transition-colors duration-200 hover:bg-surface-muted disabled:opacity-60"
    >
      {pending && <Loader2 size={14} className="shrink-0 animate-spin" />}
      <span>{pending ? pendingLabel ?? label : label}</span>
    </button>
  );
}

function SidebarLink({
  item,
  active,
  isLoading,
  collapsed,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  isLoading: boolean;
  collapsed: boolean;
  onNavigate: () => void;
}) {
  const { href, label, Icon, badge } = item;
  const showBadge = badge !== undefined && badge > 0;

  return (
    <SmartLink
      href={href}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      className={cn(
        "group relative flex items-center rounded-xl font-display text-sm font-semibold",
        "transition-colors duration-200",
        collapsed ? "justify-center px-2 py-2.5" : "gap-3 px-4 py-2.5",
        active
          ? "bg-yumm-pink/12 text-yumm-pink dark:text-[#F07A56]"
          : isLoading
            ? "bg-surface-muted text-ink"
            : "text-ink-muted hover:bg-surface-muted hover:text-ink"
      )}
    >
      {isLoading ? (
        <Loader2
          size={ICON_SIZE.md}
          className="shrink-0 animate-spin text-yumm-pink"
        />
      ) : (
        <Icon
          size={ICON_SIZE.md}
          strokeWidth={active ? 2.5 : 2}
          className="shrink-0 transition-transform duration-200 ease-out group-hover:scale-110"
        />
      )}
      <span
        className={cn(
          "grid whitespace-nowrap transition-[grid-template-columns,opacity] duration-300 ease-in-out",
          collapsed
            ? "grid-cols-[0fr] opacity-0"
            : "flex-1 grid-cols-[1fr] opacity-100"
        )}
      >
        <span className="overflow-hidden">{label}</span>
      </span>
      {!collapsed && showBadge && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-yumm-coral px-1.5 font-mono text-[10px] font-bold text-white">
          {badge > 99 ? "99+" : badge}
        </span>
      )}
      {collapsed && showBadge && (
        <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-yumm-coral" />
      )}
    </SmartLink>
  );
}

function UserAvatar({ user, title }: { user: CurrentUser; title?: string }) {
  if (user.avatarUrl) {
    return (
      <Image
        src={user.avatarUrl}
        alt={user.displayName ?? "Avatar"}
        width={36}
        height={36}
        className="shrink-0 rounded-full"
        title={title}
      />
    );
  }
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yumm-pink font-display text-sm font-semibold text-white"
      title={title}
    >
      {(user.displayName ?? user.email ?? "U").charAt(0).toUpperCase()}
    </span>
  );
}