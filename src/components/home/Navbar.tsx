"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, UtensilsCrossed, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SignInButton } from "@/components/auth/SignInButton";
import { UserMenu } from "@/components/auth/UserMenu";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import type { CurrentUser } from "@/lib/auth";

interface NavbarProps {
  user: CurrentUser | null;
  storeName: string;
}

export function Navbar({ user, storeName }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/menu", label: "Menu" },
    { href: "/#kalender", label: "Jadwal" },
    { href: "/#cara-pesan", label: "Cara Pesan" },
    { href: "/documentation/features", label: "Panduan" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-16 sm:gap-4 sm:px-6">
        {/* Left: Brand */}
        <Link
          href="/"
          className="inline-flex min-w-0 max-w-[160px] shrink items-center gap-2 font-display text-lg font-bold tracking-tight text-ink sm:max-w-[220px] sm:text-xl"
          onClick={() => setIsOpen(false)}
          title={storeName}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-yumm-pink text-white sm:h-8 sm:w-8">
            <UtensilsCrossed className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
          </span>
          <span className="truncate">{storeName}</span>
        </Link>

        {/* Center: Unboxed Desktop Navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 md:flex"
        >
          {navLinks.map((link) => {
            const baseHref = link.href.split("#")[0];
            const isActive =
              baseHref !== "/" && pathname.startsWith(baseHref);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "whitespace-nowrap shrink-0 font-display text-sm font-semibold transition-colors",
                  isActive
                    ? "text-yumm-pink dark:text-[#F07A56]"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions & Theme Toggle */}
        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          {user ? (
            <UserMenu user={user} />
          ) : (
            <Link
              href="/login"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-xl px-3.5 font-display text-sm font-semibold text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
            >
              Masuk
            </Link>
          )}
          <Link
            href="/order"
            className="inline-flex h-10 items-center whitespace-nowrap rounded-xl bg-yumm-pink px-5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b]"
          >
            Pesan Sekarang
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex shrink-0 items-center gap-1.5 md:hidden">
          <ThemeToggle />
          <Link
            href="/order"
            className="inline-flex h-9 items-center whitespace-nowrap rounded-xl bg-yumm-pink px-3 font-display text-xs font-semibold text-white"
          >
            Pesan
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-ink transition-colors hover:bg-surface-muted"
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-t border-border-subtle bg-surface-elevated px-4 py-3 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "rounded-xl px-3.5 py-2.5 font-display text-sm font-semibold transition-colors",
                  pathname === link.href
                    ? "bg-yumm-pink/10 text-yumm-pink dark:text-[#F07A56]"
                    : "text-ink hover:bg-surface-muted"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 border-t border-border-subtle" />
            <div className="px-1 py-1">
              {user ? <UserMenu user={user} /> : <SignInButton label="Masuk dengan Google" />}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}