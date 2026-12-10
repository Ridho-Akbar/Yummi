import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { CopyCodeButton } from "@/components/order/CopyCodeButton";
import { BrandLogoMark } from "@/components/brand/BrandLogo";
import { HeroDecor } from "@/components/decor/SectionDecorations";
import { getSiteSettings } from "@/features/site/queries";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface OrderSuccessPageProps {
  searchParams: Promise<{ code?: string }>;
}

export async function generateMetadata() {
  const [settings, locale] = await Promise.all([getSiteSettings(), getLocale()]);
  return {
    title: `${locale === "id" ? "Pesanan diterima" : "Order received"} — ${settings.storeInfo.name}`,
  };
}

export default async function OrderSuccessPage({
  searchParams,
}: OrderSuccessPageProps) {
  const [params, settings, locale] = await Promise.all([
    searchParams,
    getSiteSettings(),
    getLocale(),
  ]);
  const dict = getDictionary(locale);
  const code = params.code;

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-x-clip bg-surface bg-pattern-dots px-4 py-8 sm:px-6 sm:py-12">
      <HeroDecor />
      <div className="relative z-10 w-full max-w-md space-y-6 text-center sm:space-y-8">
        <Link
          href="/"
          className="inline-flex max-w-[260px] items-center justify-center gap-2 font-display text-2xl font-bold text-ink sm:text-3xl"
        >
          <BrandLogoMark
            storeName={settings.storeInfo.name}
            logoUrl={settings.storeInfo.logoUrl}
          />
          <span className="truncate">{settings.storeInfo.name}</span>
        </Link>

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 sm:h-20 sm:w-20">
          <CheckCircle
            size={36}
            strokeWidth={2}
            className="text-emerald-600 dark:text-emerald-400"
          />
        </div>

        <div className="space-y-2 sm:space-y-3">
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {dict.orderSuccess.title}
          </h1>
          <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
            {dict.orderSuccess.subtitle}
          </p>
        </div>

        {code && (
          <div className="space-y-3 rounded-2xl border-2 border-dashed border-yumm-pink/40 bg-yumm-pink/5 px-4 py-3.5 sm:px-5 sm:py-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs">
                {dict.orderSuccess.codeLabel}
              </p>
              <p className="mt-1.5 break-all font-mono text-base font-bold text-yumm-accent sm:mt-2 sm:text-lg">
                {code}
              </p>
            </div>
            <CopyCodeButton code={code} />
          </div>
        )}

        <div className="rounded-2xl border border-border-subtle bg-surface-elevated p-4 text-left shadow-sm sm:p-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs">
            {dict.orderSuccess.nextStepsTitle}
          </p>
          <ul className="mt-2.5 space-y-2 text-xs text-ink sm:mt-3 sm:text-sm">
            {dict.orderSuccess.steps.map((step, i) => (
              <li key={step} className="flex gap-2">
                <span className="font-mono font-semibold text-yumm-accent">
                  {i + 1}.
                </span>
                <span className="min-w-0 break-words">{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-block rounded-xl bg-yumm-pink px-5 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-yumm-hover sm:px-6 sm:py-3 sm:text-sm"
          >
            {dict.orderSuccess.backHome}
          </Link>
          <Link
            href="/menu"
            className="inline-block rounded-xl border border-border-subtle bg-surface-elevated px-5 py-2.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted sm:px-6 sm:py-3 sm:text-sm"
          >
            {dict.common.goToMenu}
          </Link>
        </div>
      </div>
    </main>
  );
}