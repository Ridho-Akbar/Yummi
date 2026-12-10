import Link from "next/link";
import { ArrowRight, CalendarDays, Home, ShoppingBag } from "lucide-react";
import { ICON_SIZE } from "@/lib/icons";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { HeroDecor } from "@/components/decor/SectionDecorations";

const QUICK_ICONS = [Home, ShoppingBag, CalendarDays];

export async function generateMetadata() {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Halaman Tidak Ditemukan" : "Page Not Found",
  };
}

export default async function NotFound() {
  const locale = await getLocale();
  const dict = getDictionary(locale);

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-x-clip bg-surface bg-pattern-dots px-4 py-10 sm:px-6 sm:py-12">
      <HeroDecor />
      <div className="relative z-10 w-full max-w-2xl">
        <div className="text-center">
          <p className="font-mono text-5xl font-bold leading-none text-yumm-pink/25 dark:text-yumm-accent/25 sm:text-8xl">
            404
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold leading-tight text-ink sm:text-4xl">
            {dict.notFound.title}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-ink-muted sm:mt-4 sm:text-base">
            {dict.notFound.subtitle}
          </p>
        </div>

        <div className="mt-7 grid items-start gap-2.5 sm:mt-10 sm:grid-cols-3 sm:gap-3">
          {dict.notFound.quickLinks.map((link, idx) => {
            const Icon = QUICK_ICONS[idx % QUICK_ICONS.length];
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-2xl border border-border-subtle bg-surface-elevated p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-yumm-pink/40 hover:shadow-md sm:p-4"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yumm-pink/10 sm:h-10 sm:w-10">
                  <Icon
                    size={17}
                    strokeWidth={2.2}
                    className="text-yumm-accent"
                  />
                </div>
                <p className="mt-2.5 font-display text-xs font-bold text-ink sm:mt-3 sm:text-sm">
                  {link.label}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-muted sm:text-xs">
                  {link.desc}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-yumm-accent sm:mt-3 sm:text-xs">
                  {dict.notFound.openLabel}
                  <ArrowRight
                    size={12}
                    strokeWidth={2.5}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center sm:mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-yumm-pink px-5 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-yumm-hover sm:px-6 sm:py-3 sm:text-sm"
          >
            <Home size={ICON_SIZE.sm} strokeWidth={2.5} />
            {dict.notFound.backHome}
          </Link>
        </div>
      </div>
    </main>
  );
}
