"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ICON_SIZE } from "@/lib/icons";
import type { UserRole } from "@/features/users/types";

interface UserSearchBarProps {
  initialQuery: string;
  initialRole: UserRole | undefined;
}

export function UserSearchBar({
  initialQuery,
  initialRole,
}: UserSearchBarProps) {
  const router = useRouter();
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [query, setQuery] = useState(initialQuery);
  const [role, setRole] = useState<UserRole | undefined>(initialRole);
  const [isPending, startTransition] = useTransition();
  const isFirstRender = useRef(true);
  const inputRef = useRef<HTMLInputElement>(null);

  const roleFilters: { value: UserRole | undefined; label: string }[] = [
    { value: undefined, label: isEn ? "All" : "Semua" },
    { value: "superadmin", label: "Superadmin" },
    { value: "admin", label: "Admin" },
    { value: "user", label: "User" },
  ];

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (role) params.set("role", role);
      const qs = params.toString();
      startTransition(() => {
        router.replace(qs ? `/admin/users?${qs}` : "/admin/users");
      });
    }, 350);

    return () => clearTimeout(timer);
  }, [query, role, router]);

  useEffect(() => {
    function isTypingTarget(target: EventTarget | null): boolean {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target.isContentEditable
      );
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "/" && !isTypingTarget(e.target)) {
        e.preventDefault();
        inputRef.current?.focus();
        return;
      }
      if (e.key === "Escape") {
        const input = inputRef.current;
        if (input && document.activeElement === input) {
          if (query) setQuery("");
          else input.blur();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [query]);

  return (
    <div className="space-y-2.5 sm:space-y-3">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          inputMode="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isEn ? "Search name or email..." : "Cari nama atau email..."
          }
          className="w-full rounded-yumm border border-border-subtle bg-surface-elevated px-3.5 py-2.5 pl-10 pr-10 font-body text-xs text-ink placeholder:text-ink-muted/60 focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20 sm:px-4 sm:py-3 sm:pl-11 sm:pr-14 sm:text-sm"
        />
        {isPending ? (
          <Loader2
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 animate-spin text-yumm-pink sm:left-4"
          />
        ) : (
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted sm:left-4"
          />
        )}
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted transition-colors hover:bg-surface-muted"
            aria-label={isEn ? "Clear search" : "Hapus pencarian"}
          >
            <X size={ICON_SIZE.sm} />
          </button>
        ) : (
          <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-border-subtle bg-surface-muted px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-muted sm:inline-block">
            /
          </kbd>
        )}
      </div>

      <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:gap-2 sm:pb-0">
        {roleFilters.map((filter) => {
          const active = role === filter.value;
          return (
            <button
              key={filter.label}
              type="button"
              onClick={() => setRole(filter.value)}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-full px-3.5 py-1 font-display text-[11px] font-semibold transition-colors sm:px-4 sm:py-1.5 sm:text-xs",
                active
                  ? "bg-yumm-pink text-white"
                  : "border border-border-subtle bg-surface-elevated text-ink-muted hover:text-ink"
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}