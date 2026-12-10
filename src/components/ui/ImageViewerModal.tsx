"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, UtensilsCrossed, X } from "lucide-react";

export interface ImageViewerItem {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

interface ImageViewerModalProps {
  items: ImageViewerItem[];
  initialIndex?: number;
  onClose: () => void;
}

export function ImageViewerModal({
  items,
  initialIndex = 0,
  onClose,
}: ImageViewerModalProps) {
  const safeInitial = Math.min(Math.max(initialIndex, 0), Math.max(items.length - 1, 0));
  const [index, setIndex] = useState(safeInitial);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const hasMultiple = items.length > 1;
  const current = items[index];

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      } else if (hasMultiple && e.key === "ArrowLeft") {
        setIndex((prev) => (prev - 1 + items.length) % items.length);
      } else if (hasMultiple && e.key === "ArrowRight") {
        setIndex((prev) => (prev + 1) % items.length);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [hasMultiple, items.length, onClose]);

  if (!current) return null;

  const isBroken = Boolean(failedSrcs[current.src]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title ?? current.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121110]/85 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col items-center gap-3"
      >
        <div className="flex w-full items-center justify-between gap-3 px-1">
          <div className="min-w-0 flex-1">
            {current.title && (
              <p className="truncate font-display text-sm font-bold text-white sm:text-base">
                {current.title}
              </p>
            )}
            {current.subtitle && (
              <p className="truncate font-mono text-xs tabular-nums text-white/75">
                {current.subtitle}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {hasMultiple && (
              <span className="font-mono text-xs tabular-nums text-white/75">
                {index + 1} / {items.length}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center">
          {hasMultiple && (
            <button
              type="button"
              onClick={() =>
                setIndex((prev) => (prev - 1 + items.length) % items.length)
              }
              aria-label="Previous image"
              className="absolute left-2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 sm:left-3"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          <div className="relative flex max-h-[78dvh] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#1B1917] p-2 shadow-2xl sm:p-3">
            {isBroken ? (
              <div className="flex h-64 w-full flex-col items-center justify-center gap-2 text-white/60">
                <UtensilsCrossed size={32} strokeWidth={1.5} />
                <span className="text-xs">{current.alt}</span>
              </div>
            ) : (
              <Image
                src={current.src}
                alt={current.alt}
                width={1200}
                height={1200}
                unoptimized={current.src.startsWith("data:")}
                onError={() =>
                  setFailedSrcs((prev) => ({ ...prev, [current.src]: true }))
                }
                className="max-h-[74dvh] w-auto max-w-full rounded-xl object-contain"
                priority
              />
            )}
          </div>

          {hasMultiple && (
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % items.length)}
              aria-label="Next image"
              className="absolute right-2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 sm:right-3"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
