import { getMenuProducts } from "@/features/orders/queries";
import { getActiveCarouselImages } from "@/features/carousel/queries";
import { getSiteSettings } from "@/features/site/queries";
import { MenuCarousel } from "@/components/menu/MenuCarousel";
import { MenuClient } from "@/components/menu/MenuClient";
import { PublicHeader } from "@/components/layout/PublicHeader";

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return {
    title: `Menu Hari Ini — ${settings.storeInfo.name}`,
  };
}

export default async function MenuPage() {
  const [products, carouselImages, settings] = await Promise.all([
    getMenuProducts(),
    getActiveCarouselImages(),
    getSiteSettings(),
  ]);

  return (
    <div className="min-h-dvh overflow-x-clip bg-surface pb-24">
      <PublicHeader
        storeName={settings.storeInfo.name}
        backUrl="/"
        backLabel="Beranda"
      />

      <main className="pb-10 pt-4 sm:pb-16 sm:pt-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <MenuCarousel images={carouselImages} />

          <div className="mb-6 mt-6 flex flex-col gap-1.5 sm:mb-9 sm:mt-10 sm:gap-2.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
              Katalog Hidangan
            </p>
            <h1 className="font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
              Menu Segar &amp; Siap Antar
            </h1>
            <p className="max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-sm md:text-base">
              Pilih hidangan yang tersedia hari ini atau jadwalkan pre-order sesuai kebutuhan acara.
            </p>
          </div>

          <MenuClient products={products} />
        </div>
      </main>
    </div>
  );
}