import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck2, ChefHat, PackageCheck, Utensils } from "lucide-react";
import { WhatsappIcon } from "./SocialIcon";
import type { HeroContent } from "@/features/site/types";

interface HeroSectionProps {
  hero: HeroContent;
  whatsappUrl: string | null;
}

const KITCHEN_PROMISES = [
  {
    icon: ChefHat,
    title: "Dimasak Hari Kirim",
    detail: "Racikan bumbu segar, bukan stok beku",
  },
  {
    icon: CalendarCheck2,
    title: "Kuota Harian Terpantau",
    detail: "Cek slot tanggal kosong secara langsung",
  },
  {
    icon: PackageCheck,
    title: "Kemasan Rapi & Aman",
    detail: "Sambal dan kuah terpisah anti tumpah",
  },
  {
    icon: Utensils,
    title: "Satuan hingga Katering",
    detail: "Siap untuk makan siang atau acara besar",
  },
];

export function HeroSection({ hero, whatsappUrl }: HeroSectionProps) {
  return (
    <section className="relative overflow-x-clip border-b border-border-subtle bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-14 lg:py-18">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="min-w-0 lg:col-span-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
              Dapur Pre-Order &amp; Katering Harian
            </p>

            <h1 className="mt-2.5 break-words font-display text-[26px] font-bold leading-[1.15] tracking-tight text-ink sm:mt-3.5 sm:text-4xl lg:text-[3rem]">
              {hero.tagline}
            </h1>

            {hero.subtitle && (
              <p className="mt-3 max-w-xl break-words text-sm leading-relaxed text-ink-muted sm:mt-4 sm:text-base">
                {hero.subtitle}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
              <Link
                href="/order"
                className="group inline-flex h-10 items-center gap-2 rounded-xl bg-yumm-pink px-4 font-display text-xs font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b] sm:h-11 sm:px-5 sm:text-sm"
              >
                Pesan Sekarang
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
                Jelajahi Menu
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
                  Tanya Admin
                </a>
              )}
            </div>

            {/* Factual Culinary Metrics Strip */}
            <dl className="mt-7 grid grid-cols-3 gap-2.5 border-t border-border-subtle pt-5 sm:mt-9 sm:gap-4 sm:pt-6">
              <div className="min-w-0">
                <dt className="truncate text-[11px] text-ink-muted sm:text-xs">
                  Varian Hidangan
                </dt>
                <dd className="mt-0.5 font-display text-sm font-bold tabular-nums text-ink sm:mt-1 sm:text-xl">
                  10+ Menu
                </dd>
              </div>
              <div className="min-w-0 border-l border-border-subtle pl-2.5 sm:pl-4">
                <dt className="truncate text-[11px] text-ink-muted sm:text-xs">
                  Batas Pre-Order
                </dt>
                <dd className="mt-0.5 font-display text-sm font-bold tabular-nums text-ink sm:mt-1 sm:text-xl">
                  Minimal H-1
                </dd>
              </div>
              <div className="min-w-0 border-l border-border-subtle pl-2.5 sm:pl-4">
                <dt className="truncate text-[11px] text-ink-muted sm:text-xs">
                  Opsi Sajian
                </dt>
                <dd className="mt-0.5 font-display text-sm font-bold tabular-nums text-ink sm:mt-1 sm:text-xl">
                  Box &amp; Tampah
                </dd>
              </div>
            </dl>
          </div>

          {/* Culinary Hero Visual with High-Contrast Scrim */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-border-subtle bg-surface-muted shadow-lg sm:aspect-[4/3]">
              <Image
                src="/images/hero-spread.jpg"
                alt="Berbagai hidangan hangat dan rice box segar siap antar dari dapur Yumm!"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Measured scrim overlay for crisp text legibility */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/15"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <span className="inline-block rounded-md bg-black/40 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-300 backdrop-blur-[2px] sm:text-[11px]">
                  Fresh From Our Kitchen
                </span>
                <p className="mt-1.5 font-display text-sm font-bold leading-snug text-white drop-shadow-sm sm:text-lg lg:text-xl">
                  Nusantara &amp; Modern Rice Bowls, Ramean Box, hingga Nasi Liwet Tampah
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Operational Promises Strip */}
        <div className="mt-8 grid gap-3.5 rounded-2xl border border-border-subtle bg-surface-elevated p-4 sm:mt-10 sm:grid-cols-2 sm:gap-4 sm:p-5 lg:grid-cols-4 lg:gap-5">
          {KITCHEN_PROMISES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex min-w-0 items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yumm-pink/10 text-yumm-pink dark:text-[#F07A56]">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="break-words font-display text-xs font-bold text-ink sm:text-sm">
                    {item.title}
                  </p>
                  <p className="mt-0.5 break-words text-[11px] leading-relaxed text-ink-muted sm:text-xs">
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