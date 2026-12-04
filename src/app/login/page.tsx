import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Calendar, Lock, MessageCircle, ShoppingBag } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getSiteSettings } from "@/features/site/queries";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { SignInButton } from "@/components/auth/SignInButton";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { BrandLogoMark } from "@/components/brand/BrandLogo";

export async function generateMetadata() {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Masuk" : "Sign In",
  };
}

interface LoginPageProps {
  searchParams: Promise<{ next?: string; error?: string }>;
}

const HIGHLIGHT_ICONS = [Calendar, ShoppingBag, MessageCircle];

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const [params, user, settings, locale] = await Promise.all([
    searchParams,
    getCurrentUser(),
    getSiteSettings(),
    getLocale(),
  ]);

  if (user) {
    redirect(params.next ?? "/");
  }

  const dict = getDictionary(locale);
  const storeName = settings.storeInfo.name;
  const logoUrl = settings.storeInfo.logoUrl;

  return (
    <main className="grid min-h-dvh overflow-x-clip bg-surface lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-[#1e1916] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden
          className="absolute -right-28 -top-28 h-80 w-80 rounded-full bg-yumm-pink/25 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl"
        />

        <div className="relative flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-3 font-display text-3xl font-bold text-white">
            <BrandLogoMark storeName={storeName} logoUrl={logoUrl} sizeClassName="h-9 w-9" />
            <span>{storeName}</span>
          </Link>
        </div>

        <div className="relative space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              {dict.login.panelKicker}
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white xl:text-4xl">
              {dict.login.panelTitle}
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              {dict.login.panelSubtitle}
            </p>
          </div>

          <ul className="space-y-5">
            {dict.login.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Icon size={16} strokeWidth={2.2} className="text-amber-300" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/70">
                      {item.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative">
          <p className="text-xs text-white/55">
            &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
          </p>
        </div>
      </aside>

      <div className="relative flex items-center justify-center bg-surface px-4 py-12 sm:px-6">
        <div className="absolute right-4 top-4 flex items-center gap-2 sm:right-6 sm:top-6">
          <LanguageToggle compact />
          <ThemeToggle />
        </div>

        <div className="relative w-full max-w-md min-w-0">
          <div className="rounded-2xl border border-border-subtle bg-surface-elevated p-5 shadow-xl sm:p-8">
            <div className="text-center">
              <Link
                href="/"
                className="inline-flex max-w-full items-center justify-center gap-2 font-display text-2xl font-bold text-ink sm:text-3xl lg:hidden"
              >
                <BrandLogoMark storeName={storeName} logoUrl={logoUrl} />
                <span className="truncate">{storeName}</span>
              </Link>

              <h1 className="mt-4 font-display text-xl font-bold leading-tight text-ink sm:mt-6 sm:text-3xl lg:mt-0">
                {dict.login.cardTitle}
              </h1>
              <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-ink-muted sm:mt-3 sm:text-sm">
                {dict.login.cardSubtitle}
              </p>
            </div>

            {params.error && (
              <div className="mt-5 rounded-xl border border-yumm-coral/35 bg-yumm-coral/10 px-3.5 py-2.5 text-xs text-yumm-coral sm:mt-6 sm:px-4 sm:py-3 sm:text-sm">
                {params.error === "missing_code" && dict.login.errors.missing_code}
                {params.error === "auth_failed" && dict.login.errors.auth_failed}
                {params.error === "oauth_failed" && dict.login.errors.oauth_failed}
              </div>
            )}

            <div className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4">
              <div className="[&>form]:w-full [&_button]:w-full">
                <SignInButton next={params.next} />
              </div>

              <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-border-subtle" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted sm:text-[11px]">
                  {dict.login.or}
                </span>
                <span className="h-px flex-1 bg-border-subtle" />
              </div>

              <Link
                href="/order"
                className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 transition-colors hover:border-yumm-pink/50 hover:bg-surface-muted sm:gap-3 sm:px-4 sm:py-3"
              >
                <span className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-yumm-pink/12 text-yumm-pink dark:text-[#F07A56] sm:h-9 sm:w-9">
                    <ShoppingBag size={15} strokeWidth={2.2} />
                  </span>
                  <span className="flex min-w-0 flex-col items-start">
                    <span className="truncate font-display text-xs font-semibold text-ink sm:text-sm">
                      {dict.login.guestTitle}
                    </span>
                    <span className="truncate text-[11px] text-ink-muted">
                      {dict.login.guestDesc}
                    </span>
                  </span>
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={2.2}
                  className="shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-yumm-pink dark:group-hover:text-[#F07A56]"
                />
              </Link>
            </div>

            <div className="mt-5 rounded-xl border border-border-subtle bg-surface-muted/70 px-3.5 py-2.5 sm:mt-6 sm:px-4 sm:py-3">
              <div className="flex gap-2.5">
                <Lock
                  size={14}
                  strokeWidth={2.5}
                  className="mt-0.5 shrink-0 text-yumm-pink dark:text-[#F07A56]"
                />
                <p className="min-w-0 break-words text-[11px] leading-relaxed text-ink-muted sm:text-xs">
                  {dict.login.lockNotePrefix}{" "}
                  <strong className="text-ink">{dict.login.lockNoteBold}</strong>{" "}
                  {dict.login.lockNoteSuffix}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-ink-muted">
            {dict.login.termsPrefix}{" "}
            <Link
              href="/terms"
              className="font-semibold text-yumm-pink underline-offset-4 hover:underline dark:text-[#F07A56]"
            >
              {dict.login.termsLink}
            </Link>
            {dict.login.termsSuffix}
          </p>
        </div>
      </div>
    </main>
  );
}