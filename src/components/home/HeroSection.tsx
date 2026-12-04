import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck2, ChefHat, PackageCheck, Utensils } from "lucide-react";
import { WhatsappIcon } from "./SocialIcon";
import type { HeroContent } from "@/features/site/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";

interface HeroSectionProps {
  hero: HeroContent;
  whatsappUrl: string | null;
  dict: Dictionary;
  locale: Locale;
}

const PROMISE_ICONS = [ChefHat, CalendarCheck2, PackageCheck, Utensils];

const LEGACY_HERO_TAGLINES = new Set([
  "Hidangan hangat & menu favorit untuk setiap acara",
  "Kue & roti rumahan hangat dari dapur kami",
]);

export function HeroSection({
  hero,
  whatsappUrl,
  dict,
  locale,
}: HeroSectionProps) {
  const kicker = hero.kicker?.trim() || dict.hero.kicker;

  const isLegacyDefault = LEGACY_HERO_TAGLINES.has(hero.tagline?.trim() ?? "");
  const tagline =
    hero.tagline?.trim() && !(locale === "en" && isLegacyDefault)
      ? hero.tagline
      : dict.hero.tagline;

  const subtitle = hero.subtitle?.trim() || dict.hero.subtitle;
  const heroImage = hero.imageUrl?.trim() || "/images/hero-spread.jpg";
  const imageBadge = hero.imageBadge?.trim() || dict.hero.imageBadge;
  const imageCaption = hero.imageCaption?.trim() || dict.hero.imageCaption;

  const metrics =
    hero.metrics && hero.metrics.length > 0 ? hero.metrics : dict.hero.metrics;
  const promises =
    hero.promises && hero.promises.length > 0
      ? hero.promises
      : dict.hero.promises;

  return (
    <section className="relative overflow-x-clip border-b border-border-subtle bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-14 lg:py-16">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
              {kicker}
            </p>

            <h1 className="mt-2 break-words font-display text-[26px] font-bold leading-[1.15] tracking-tight text-ink sm:mt-3.5 sm:text-4xl lg:text-[2.95rem]">
              {tagline}
            </h1>

            {subtitle && (
              <p className="mt-2.5 max-w-xl break-words text-xs leading-relaxed text-ink-muted sm:mt-4 sm:text-base">
                {subtitle}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-3">
              <Link
                href="/order"
                className="group inline-flex h-10 items-center gap-2 rounded-xl bg-yumm-pink px-4 font-display text-xs font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b] sm:h-11 sm:px-5 sm:text-sm"
              >
                {dict.hero.orderNow}
                <ArrowRight
                  size={15}
                  strokeWidth={2.5}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/menu"
                className="inline-flex h-10 items-center rounded-xl border border-border-subtle bg-surface-elevated px-4 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted sm:h-11 sm:px-5 sm:text-sm"
              >
                {dict.hero.exploreMenu}
              </Link>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl px-2.5 font-display text-xs font-semibold text-ink-muted transition-colors hover:text-ink sm:h-11 sm:px-3 sm:text-sm"
                >
                  <span className="text-emerald-600 dark:text-emerald-400">
                    <WhatsappIcon size={16} />
                  </span>
                  {dict.hero.askAdmin}
                </a>
              )}
            </div>

            <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-border-subtle pt-4 sm:mt-8 sm:gap-4 sm:pt-6">
              {metrics.slice(0, 3).map((metric, idx) => (
                <div
                  key={`${metric.label}-${idx}`}
                  className={
                    idx > 0 ? "min-w-0 border-l border-border-subtle pl-2 sm:pl-4" : "min-w-0"
                  }
                >
                  <dt className="truncate text-[10px] text-ink-muted sm:text-xs">
                    {metric.label}
                  </dt>
                  <dd className="mt-0.5 truncate font-display text-xs font-bold tabular-nums text-ink sm:mt-1 sm:text-lg">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border-subtle bg-surface-muted shadow-lg sm:aspect-[4/3]">
              <Image
                src={heroImage}
                alt={imageCaption}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15"
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-6">
                <span className="inline-block rounded-md bg-black/45 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-300 backdrop-blur-[2px] sm:text-[11px]">
                  {imageBadge}
                </span>
                <p className="mt-1 font-display text-sm font-bold leading-snug text-white drop-shadow-sm sm:mt-1.5 sm:text-lg lg:text-xl">
                  {imageCaption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-first 2x2 dense promises grid */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 rounded-2xl border border-border-subtle bg-surface-elevated p-3 sm:mt-10 sm:gap-4 sm:p-5 lg:grid-cols-4 lg:gap-5">
          {promises.slice(0, 4).map((item, idx) => {
            const Icon = PROMISE_ICONS[idx % PROMISE_ICONS.length];
            return (
              <div key={`${item.title}-${idx}`} className="flex min-w-0 flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-yumm-pink/10 text-yumm-pink dark:text-[#F07A56] sm:h-9 sm:w-9 sm:rounded-xl">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="break-words font-display text-xs font-bold leading-snug text-ink sm:text-sm">
                    {item.title}
                  </p>
                  <p className="mt-0.5 break-words text-[11px] leading-snug text-ink-muted sm:text-xs sm:leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}