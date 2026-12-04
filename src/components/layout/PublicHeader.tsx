import Link from "next/link";
import { ArrowLeft, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

interface PublicHeaderProps {
  storeName: string;
  backUrl?: string;
  backLabel?: string;
  showOrderBtn?: boolean;
}

export function PublicHeader({
  storeName,
  backUrl = "/",
  backLabel = "Beranda",
  showOrderBtn = false,
}: PublicHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-16 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-w-0 max-w-[165px] items-center gap-2 font-display text-lg font-bold tracking-tight text-ink sm:max-w-xs sm:text-xl"
          title={storeName}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-yumm-pink text-white sm:h-8 sm:w-8">
            <UtensilsCrossed className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
          </span>
          <span className="truncate">{storeName}</span>
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          {showOrderBtn ? (
            <Link
              href="/order"
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl bg-yumm-pink px-3 font-display text-xs font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b] sm:h-10 sm:px-4 sm:text-sm"
            >
              <ShoppingBag size={15} strokeWidth={2.2} />
              Pesan
            </Link>
          ) : (
            <Link
              href={backUrl}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border border-border-subtle bg-surface-elevated px-3 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted sm:h-10 sm:px-4 sm:text-sm"
            >
              <ArrowLeft size={15} strokeWidth={2.2} />
              <span className="max-w-[110px] truncate sm:max-w-none">{backLabel}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
