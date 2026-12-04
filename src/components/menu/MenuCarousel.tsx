"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CarouselImage } from "@/features/carousel/queries";

const SLIDE_CAPTIONS = [
  {
    eyebrow: "Paket Ramean & Katering",
    title: "Pesan Bento Ramean Kantor & Nasi Liwet Tampah Lebih Hemat",
  },
  {
    eyebrow: "Dimasak Segar Setiap Pagi",
    title: "Lauk Nusantara & Rice Bowl Hangat Langsung ke Meja Anda",
  },
];

export function MenuCarousel({ images = [] }: { images?: CarouselImage[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images]);

  if (!images || images.length === 0) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-muted sm:aspect-[21/9]">
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-yumm-pink/15 via-surface-muted to-yumm-mint/15 px-4 text-center">
          <UtensilsCrossed size={36} className="text-yumm-pink/60 dark:text-[#F07A56]/70" />
          <p className="mt-2.5 font-display text-xs font-bold text-ink-muted sm:text-sm">
            Promo sajian minggu ini segera hadir
          </p>
        </div>
      </div>
    );
  }

  const caption = SLIDE_CAPTIONS[current % SLIDE_CAPTIONS.length];

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-muted shadow-md sm:aspect-[21/9]">
      {images.map((img, idx) => (
        <div
          key={img.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-in-out",
            idx === current ? "z-10 opacity-100" : "z-0 opacity-0"
          )}
        >
          <Image
            src={img.imageUrl}
            alt={`Promo dapur ${idx + 1}`}
            fill
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="object-cover"
            priority={idx === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/15" />
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-4 sm:gap-4 sm:p-7">
        <div className="min-w-0 max-w-xl">
          <span className="inline-block rounded-md bg-black/40 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-300 backdrop-blur-[2px] sm:text-[11px]">
            {caption.eyebrow}
          </span>
          <p className="mt-1 break-words font-display text-sm font-bold leading-snug text-white drop-shadow-sm sm:text-xl md:text-2xl">
            {caption.title}
          </p>
        </div>

        {images.length > 1 && (
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() =>
                setCurrent((c) => (c - 1 + images.length) % images.length)
              }
              aria-label="Slide sebelumnya"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 sm:h-9 sm:w-9"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => setCurrent((c) => (c + 1) % images.length)}
              aria-label="Slide berikutnya"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 sm:h-9 sm:w-9"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}