import { Suspense } from "react";
import type { Metadata } from "next";
import { getActiveCarouselImages } from "@/features/carousel/queries";
import { CarouselManager } from "@/components/admin/CarouselManager";
import { AdminGridContentSkeleton } from "@/components/ui/PageSkeleton";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Carousel Menu — Admin" : "Menu Carousel — Admin",
  };
}

export default async function AdminCarouselPage() {
  const locale = await getLocale();
  const isId = locale === "id";

  return (
    <div className="space-y-4 sm:space-y-6">
      <header>
        <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
          {isId ? "Gambar Carousel" : "Carousel Banners"}
        </h1>
        <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
          {isId
            ? "Gambar promosi yang muncul di bagian paling atas halaman Menu. Rasio gambar otomatis akan dipotong menjadi 21:9."
            : "Promotional banners shown at the top of the Menu page. Automatically cropped to 21:9."}
        </p>
      </header>

      <Suspense fallback={<AdminGridContentSkeleton cards={3} />}>
        <CarouselContent />
      </Suspense>
    </div>
  );
}

async function CarouselContent() {
  const images = await getActiveCarouselImages();
  return <CarouselManager initialImages={images} />;
}
