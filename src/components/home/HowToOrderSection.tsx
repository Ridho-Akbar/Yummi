import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HowToOrderItem } from "@/features/site/types";

interface HowToOrderSectionProps {
  items: HowToOrderItem[];
}

export function HowToOrderSection({ items }: HowToOrderSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      id="cara-pesan"
      className="overflow-x-clip border-y border-border-subtle bg-surface-muted/50 px-4 py-10 sm:px-6 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
              Alur Pemesanan
            </p>
            <h2 className="mt-1.5 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
              Cara Mudah Pesan Pre-Order
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm md:text-base">
              Proses pemesanan dirancang ringkas agar jadwal masak dan pengantaranmu langsung tercatat.
            </p>
          </div>

          <Link
            href="/order"
            className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-xl bg-yumm-pink px-4 font-display text-xs font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b] sm:h-11 sm:self-auto sm:px-5 sm:text-sm"
          >
            Mulai Pesan Sekarang
            <ArrowRight size={15} strokeWidth={2.2} />
          </Link>
        </div>

        <div
          className={cn(
            "grid gap-3.5 sm:grid-cols-2 sm:gap-4",
            items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          )}
        >
          {items.map((item, index) => (
            <div
              key={item.title}
              className="min-w-0 rounded-2xl border border-border-subtle bg-surface-elevated p-4 sm:p-5"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-yumm-pink dark:text-[#F07A56] sm:text-xs">
                Langkah {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 break-words font-display text-sm font-bold text-ink sm:mt-2.5 sm:text-base">
                {item.title}
              </h3>
              <p className="mt-1.5 break-words text-xs leading-relaxed text-ink-muted sm:text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}