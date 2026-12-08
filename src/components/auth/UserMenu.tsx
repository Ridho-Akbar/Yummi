"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { signOut } from "@/features/auth/actions";
import type { CurrentUser } from "@/lib/auth";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface UserMenuProps {
  user: CurrentUser;
  align?: "left" | "right";
}

export function UserMenu({ user, align = "right" }: UserMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isNavigating, startTransition] = useTransition();
  const ref = useRef<HTMLDivElement>(null);
  const { dict, locale } = useLanguage();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initials = (user.displayName ?? user.email ?? "U")
    .charAt(0)
    .toUpperCase();

  const isAdmin = user.role === "admin" || user.role === "superadmin";
  const isSuperadmin = user.role === "superadmin";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated transition-colors hover:bg-surface-muted"
        aria-label={dict.nav.userMenu}
        aria-expanded={open}
      >
        {user.avatarUrl ? (
          <Image
            src={user.avatarUrl}
            alt={user.displayName ?? "Avatar"}
            width={34}
            height={34}
            className="rounded-lg object-cover"
          />
        ) : (
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-yumm-pink font-display text-sm font-semibold text-white">
            {initials}
          </span>
        )}
      </button>

      {open && (
        <div
          className={`absolute top-full z-50 mt-2 w-56 rounded-2xl border border-border-subtle bg-surface-elevated p-2 shadow-xl ${
            align === "left" ? "left-0" : "right-0"
          }`}
        >
          <div className="px-3 py-2">
            <div className="flex items-center gap-2">
              <p className="truncate font-display text-sm font-semibold text-ink">
                {user.displayName ?? dict.nav.unnamed}
              </p>
              {isSuperadmin && (
                <span className="shrink-0 rounded-md bg-yumm-pink/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-yumm-pink dark:text-[#F07A56]">
                  Super
                </span>
              )}
            </div>
            <p className="truncate text-xs text-ink-muted">{user.email}</p>
          </div>
          <hr className="my-1 border-border-subtle" />
          {isAdmin && (
            <button
              type="button"
              disabled={isNavigating}
              onClick={() => {
                startTransition(() => {
                  router.push("/admin");
                });
              }}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-ink transition-colors hover:bg-surface-muted disabled:opacity-60"
            >
              {isNavigating && (
                <Loader2 size={14} className="shrink-0 animate-spin text-yumm-pink" />
              )}
              <span>{dict.nav.adminDashboard}</span>
            </button>
          )}
          <form action={signOut}>
            <SignOutMenuButton
              label={dict.common.signOut}
              pendingLabel={locale === "id" ? "Keluar..." : "Signing out..."}
            />
          </form>
        </div>
      )}
    </div>
  );
}

function SignOutMenuButton({
  label,
  pendingLabel,
}: {
  label: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-yumm-pink transition-colors hover:bg-surface-muted disabled:opacity-60 dark:text-[#F07A56]"
    >
      {pending && <Loader2 size={14} className="shrink-0 animate-spin" />}
      <span>{pending ? pendingLabel : label}</span>
    </button>
  );
}
