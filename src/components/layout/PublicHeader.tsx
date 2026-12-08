"use client";

import { SmartLink } from "@/components/navigation/SmartLink";
import { Home, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { BrandLogoMark } from "@/components/brand/BrandLogo";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface PublicHeaderProps {
  storeName: string;
  logoUrl?: string | null;
  showHomeLink?: boolean;
  showMenuLink?: boolean;
  showOrderBtn?: boolean;
}

export function PublicHeader({
  storeName,
  logoUrl,
  showHomeLink = true,
  showMenuLink = false,
  showOrderBtn = false,
}: PublicHeaderProps) {
  const { dict } = useLanguage();

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-16 sm:gap-3 sm:px-6">
        <SmartLink
          href="/"
          className="inline-flex min-w-0 max-w-[140px] items-center gap-2 font-display text-base font-bold tracking-tight text-ink sm:max-w-xs sm:text-xl"
          title={storeName}
        >
          <BrandLogoMark storeName={storeName} logoUrl={logoUrl} />
          <span className="truncate">{storeName}</span>
        </SmartLink>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageToggle compact />
          <ThemeToggle />

          {showHomeLink && (
            <SmartLink
              href="/"
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border border-border-subtle bg-surface-elevated px-2.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted sm:h-10 sm:px-3.5 sm:text-sm"
            >
              <Home size={14} strokeWidth={2.2} />
              <span>{dict.common.home}</span>
            </SmartLink>
          )}

          {showMenuLink && (
            <SmartLink
              href="/menu"
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border border-border-subtle bg-surface-elevated px-2.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted sm:h-10 sm:px-3.5 sm:text-sm"
            >
              <UtensilsCrossed size={14} strokeWidth={2.2} />
              <span>{dict.common.menu}</span>
            </SmartLink>
          )}

          {showOrderBtn && (
            <SmartLink
              href="/order"
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl bg-yumm-pink px-3 font-display text-xs font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b] sm:h-10 sm:px-4 sm:text-sm"
            >
              <ShoppingBag size={14} strokeWidth={2.2} />
              <span>{dict.common.order}</span>
            </SmartLink>
          )}
        </div>
      </div>
    </header>
  );
}
