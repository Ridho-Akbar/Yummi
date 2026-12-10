"use client";

import { useState } from "react";
import Image from "next/image";
import { Calendar, Expand, ImageOff } from "lucide-react";
import type { TestimonialItem } from "@/features/site/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";
import { formatLongDate } from "@/lib/calendar";
import {
  ImageViewerModal,
  type ImageViewerItem,
} from "@/components/ui/ImageViewerModal";
import { WarmRibbonDecor } from "@/components/decor/SectionDecorations";

interface TestimonialsSectionProps {
  items: TestimonialItem[];
  dict: Dictionary;
  locale: Locale;
}

export function TestimonialsSection({
  items,
  dict,
  locale,
}: TestimonialsSectionProps) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const list = items.length > 0 ? items : [...dict.testimonials.defaultItems];

  const viewerItems: ImageViewerItem[] = list.map((item, idx) => ({
    src: item.imageUrl,
    alt: `${dict.testimonials.viewScreenshot} ${idx + 1}`,
    subtitle: item.postedAt
      ? `${dict.testimonials.postedLabel} ${formatLongDate(item.postedAt, locale)}`
      : undefined,
  }));

  return (
    <section className="relative overflow-x-clip bg-surface px-4 py-8 sm:px-6 sm:py-16 lg:py-20">
      <WarmRibbonDecor />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-5 max-w-2xl sm:mb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-accent sm:text-xs">
            {dict.testimonials.kicker}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
            {dict.testimonials.title}
          </h2>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {list.map((item, idx) => {
            const isBroken = Boolean(failedUrls[item.imageUrl]);
            const formattedDate = item.postedAt
              ? formatLongDate(item.postedAt, locale)
              : "";

            return (
              <button
                key={`${item.imageUrl}-${idx}`}
                type="button"
                onClick={() => setViewerIndex(idx)}
                aria-label={`${dict.testimonials.viewScreenshot} ${idx + 1}`}
                className="group flex w-[240px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated text-left transition-all hover:border-yumm-pink/45 hover:shadow-md focus-visible:outline-2 focus-visible:outline-yumm-pink md:w-auto"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-muted">
                  {isBroken ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-ink-muted/60">
                      <ImageOff size={28} strokeWidth={1.6} />
                      <span className="text-xs">{dict.testimonials.viewScreenshot}</span>
                    </div>
                  ) : (
                    <Image
                      src={item.imageUrl}
                      alt={`${dict.testimonials.viewScreenshot} ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 240px, 360px"
                      unoptimized={item.imageUrl.startsWith("data:")}
                      onError={() =>
                        setFailedUrls((prev) => ({
                          ...prev,
                          [item.imageUrl]: true,
                        }))
                      }
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  )}

                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-black/50 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-105"
                  >
                    <Expand size={15} />
                  </span>

                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-3 pb-2.5 pt-8 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <span className="font-display text-xs font-semibold text-white">
                      {dict.testimonials.viewScreenshot}
                    </span>
                  </div>
                </div>

                {formattedDate && (
                  <div className="flex items-center gap-2 border-t border-border-subtle px-3.5 py-2.5 sm:px-4">
                    <Calendar
                      size={13}
                      strokeWidth={2}
                      className="shrink-0 text-yumm-accent"
                      aria-hidden
                    />
                    <time
                      dateTime={item.postedAt}
                      className="truncate font-mono text-[11px] tabular-nums text-ink-muted sm:text-xs"
                    >
                      {dict.testimonials.postedLabel} {formattedDate}
                    </time>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {viewerIndex !== null && (
        <ImageViewerModal
          items={viewerItems}
          initialIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </section>
  );
}
