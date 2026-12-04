"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { BrandLogoMark } from "@/components/brand/BrandLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

interface DocsHeaderProps {
  storeName: string;
  logoUrl?: string | null;
  active: "features" | "admin-guide" | "developer";
}

export function DocsHeader({ storeName, logoUrl, active }: DocsHeaderProps) {
  const { dict } = useLanguage();

  const tabs = [
    {
      key: "features" as const,
      href: "/documentation/features",
      label: dict.docs.features,
    },
    {
      key: "admin-guide" as const,
      href: "/documentation/admin-guide",
      label: dict.docs.adminGuide,
    },
    {
      key: "developer" as const,
      href: "/documentation/developer",
      label: dict.docs.developer,
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:flex-nowrap sm:px-6 sm:py-3">
        <Link
          href="/"
          className="inline-flex max-w-[160px] items-center gap-2 font-display text-lg font-bold text-ink sm:max-w-[200px] sm:text-xl"
          title={storeName}
        >
          <BrandLogoMark storeName={storeName} logoUrl={logoUrl} />
          <span className="truncate">{storeName}</span>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5 sm:order-3">
          <LanguageToggle compact />
          <ThemeToggle />
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-border-subtle bg-surface-elevated px-2.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted sm:h-10 sm:px-3"
          >
            <Home size={13} />
            <span className="hidden sm:inline">{dict.common.home}</span>
          </Link>
        </div>

        <nav className="no-scrollbar order-3 flex w-full items-center gap-1 overflow-x-auto sm:order-2 sm:w-auto sm:gap-2">
          {tabs.map((tab) => {
            const isCurrent = tab.key === active;
            return (
              <Link
                key={tab.key}
                href={tab.href}
                className={cn(
                  "whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm",
                  isCurrent
                    ? "bg-yumm-pink/12 text-yumm-pink dark:text-[#F07A56]"
                    : "text-ink-muted hover:bg-surface-muted hover:text-ink"
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
