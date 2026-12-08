"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { SmartLink } from "@/components/navigation/SmartLink";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SignInButton } from "@/components/auth/SignInButton";
import { UserMenu } from "@/components/auth/UserMenu";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { BrandLogoMark } from "@/components/brand/BrandLogo";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { CurrentUser } from "@/lib/auth";

interface NavbarProps {
  user: CurrentUser | null;
  storeName: string;
  logoUrl?: string | null;
}

export function Navbar({ user, storeName, logoUrl }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { dict } = useLanguage();

  const navLinks = [
    { href: "/menu", label: dict.nav.menu },
    { href: "/#kalender", label: dict.nav.schedule },
    { href: "/#cara-pesan", label: dict.nav.howToOrder },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-16 sm:gap-4 sm:px-6">
        <SmartLink
          href="/"
          className="inline-flex min-w-0 max-w-[145px] shrink items-center gap-2 font-display text-lg font-bold tracking-tight text-ink sm:max-w-[220px] sm:text-xl"
          onClick={() => setIsOpen(false)}
          title={storeName}
        >
          <BrandLogoMark storeName={storeName} logoUrl={logoUrl} />
          <span className="truncate">{storeName}</span>
        </SmartLink>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navLinks.map((link) => {
            const baseHref = link.href.split("#")[0];
            const isActive =
              baseHref !== "/" && pathname.startsWith(baseHref);
            return (
              <SmartLink
                key={link.href}
                href={link.href}
                className={cn(
                  "shrink-0 whitespace-nowrap font-display text-sm font-semibold transition-colors",
                  isActive
                    ? "text-yumm-pink dark:text-[#F07A56]"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {link.label}
              </SmartLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageToggle compact />
          <ThemeToggle />
          {user ? (
            <UserMenu user={user} />
          ) : (
            <SmartLink
              href="/login"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-xl px-3 font-display text-sm font-semibold text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
            >
              {dict.common.signIn}
            </SmartLink>
          )}
          <SmartLink
            href="/order"
            className="inline-flex h-10 items-center whitespace-nowrap rounded-xl bg-yumm-pink px-4 font-display text-sm font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b]"
          >
            {dict.common.orderNow}
          </SmartLink>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 md:hidden">
          <LanguageToggle compact />
          <ThemeToggle />
          <SmartLink
            href="/order"
            className="inline-flex h-9 items-center whitespace-nowrap rounded-xl bg-yumm-pink px-2.5 font-display text-xs font-semibold text-white"
          >
            {dict.common.order}
          </SmartLink>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-ink transition-colors hover:bg-surface-muted"
            aria-label={isOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-border-subtle bg-surface-elevated px-4 py-3 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <SmartLink
                key={link.href}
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
              </SmartLink>
            ))}
            <div className="my-2 border-t border-border-subtle" />
            <div className="px-1 py-1">
              {user ? (
                <UserMenu user={user} />
              ) : (
                <SignInButton label={dict.nav.signInGoogle} />
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}