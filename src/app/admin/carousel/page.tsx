import { getActiveCarouselImages } from "@/features/carousel/queries";
import { CarouselManager } from "@/components/admin/CarouselManager";

export const metadata = {
  title: "Carousel Menu — Admin",
};

export default async function AdminCarouselPage() {
  const images = await getActiveCarouselImages();

  return (
    <div className="space-y-4 sm:space-y-6">
      <header>
        <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
          Gambar Carousel
        </h1>
        <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
          Gambar promosi yang muncul di bagian paling atas halaman Menu.
          Rasio gambar otomatis akan dipotong menjadi 21:9.
        </p>
      </header>

      <CarouselManager initialImages={images} />
    </div>
  );
}
