import {
  CalendarCheck2,
  ChefHat,
  Clock,
  MessageSquare,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import type { WhyChooseItem } from "@/features/site/types";

interface WhyChooseSectionProps {
  items: WhyChooseItem[];
}

const FEATURE_ICONS = [
  ChefHat,
  ShieldCheck,
  PackageCheck,
  Clock,
  CalendarCheck2,
  MessageSquare,
];

export function WhyChooseSection({ items }: WhyChooseSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="overflow-x-clip border-y border-border-subtle bg-surface-muted/50 px-4 py-10 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 max-w-2xl sm:mb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
            Standar Dapur Kami
          </p>
          <h2 className="mt-1.5 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
            Kenapa Pelanggan Memilih Kami
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm md:text-base">
            Bukan sekadar masak cepat, setiap porsi diracik dengan takaran konsisten dan pengantaran terencana.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
            return (
              <div
                key={item.title}
                className="min-w-0 rounded-2xl border border-border-subtle bg-surface-elevated p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-yumm-pink/35 hover:shadow-md sm:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yumm-pink/10 text-yumm-pink dark:text-[#F07A56]">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
                  </span>
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-ink-muted sm:text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-3.5 break-words font-display text-sm font-bold text-ink sm:mt-4 sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 break-words text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}