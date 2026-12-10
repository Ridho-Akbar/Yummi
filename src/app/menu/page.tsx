import { Suspense } from "react";
import { getMenuProducts } from "@/features/orders/queries";
import { getActiveCarouselImages } from "@/features/carousel/queries";
import { getSiteSettings } from "@/features/site/queries";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { MenuCarousel } from "@/components/menu/MenuCarousel";
import { MenuClient } from "@/components/menu/MenuClient";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { CornerOrbitDecor } from "@/components/decor/SectionDecorations";

export async function generateMetadata() {
  const [settings, locale] = await Promise.all([getSiteSettings(), getLocale()]);
  return {
    title: `${locale === "id" ? "Menu Hari Ini" : "Today's Menu"} — ${settings.storeInfo.name}`,
  };
}

export default async function MenuPage() {
  const [settings, locale] = await Promise.all([
    getSiteSettings(),
    getLocale(),
  ]);
  const dict = getDictionary(locale);

  return (
    <div className="min-h-dvh overflow-x-clip bg-surface bg-pattern-dots pb-24">
      <PublicHeader
        storeName={settings.storeInfo.name}
        logoUrl={settings.storeInfo.logoUrl}
        showHomeLink
        showOrderBtn
      />

      <main className="relative overflow-hidden pb-10 pt-4 sm:pb-16 sm:pt-7">
        <CornerOrbitDecor variant="right" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Suspense fallback={<MenuFeedSkeleton />}>
            <MenuFeed dict={dict} />
          </Suspense>
        </div>
      </main>
    </div>
  );
}

async function MenuFeed({ dict }: { dict: ReturnType<typeof getDictionary> }) {
  const [products, carouselImages] = await Promise.all([
    getMenuProducts(),
    getActiveCarouselImages(),
  ]);

  return (
    <>
      <MenuCarousel images={carouselImages} />

      <div className="mb-5 mt-5 flex flex-col gap-1 sm:mb-8 sm:mt-9 sm:gap-2">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-accent sm:text-xs">
          {dict.menu.kicker}
        </p>
        <h1 className="font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
          {dict.menu.title}
        </h1>
        <p className="max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-sm md:text-base">
          {dict.menu.subtitle}
        </p>
      </div>

      <MenuClient products={products} />
    </>
  );
}

function MenuFeedSkeleton() {
  return (
    <div className="space-y-6">
      <div className="aspect-[16/9] w-full animate-pulse rounded-2xl bg-ink/[0.09] dark:bg-ink/[0.12] sm:aspect-[21/9]" />
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="h-56 animate-pulse rounded-xl bg-ink/[0.09] dark:bg-ink/[0.12]"
          />
        ))}
      </div>
    </div>
  );
}