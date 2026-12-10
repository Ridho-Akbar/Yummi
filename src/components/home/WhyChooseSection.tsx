import {
  CalendarCheck2,
  ChefHat,
  Clock,
  MessageSquare,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import type { WhyChooseItem } from "@/features/site/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { CornerOrbitDecor } from "@/components/decor/SectionDecorations";

interface WhyChooseSectionProps {
  items: WhyChooseItem[];
  dict: Dictionary;
}

const FEATURE_ICONS = [
  ChefHat,
  ShieldCheck,
  PackageCheck,
  Clock,
  CalendarCheck2,
  MessageSquare,
];

export function WhyChooseSection({ items, dict }: WhyChooseSectionProps) {
  const list = items.length > 0 ? items : [...dict.whyChoose.defaultItems];

  return (
    <section className="relative overflow-x-clip border-y border-border-subtle bg-surface-muted/50 bg-pattern-woven px-4 py-8 sm:px-6 sm:py-16 lg:py-20">
      <CornerOrbitDecor variant="right" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-5 max-w-2xl sm:mb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-accent sm:text-xs">
            {dict.whyChoose.kicker}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
            {dict.whyChoose.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm md:text-base">
            {dict.whyChoose.subtitle}
          </p>
        </div>

        {/* Mobile-first compact horizontal row cards eliminate empty box space */}
        <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {list.map((item, index) => {
            const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
            return (
              <div
                key={`${item.title}-${index}`}
                className="flex min-w-0 items-start gap-3 rounded-2xl border border-border-subtle bg-surface-elevated p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-yumm-pink/35 hover:shadow-md sm:block sm:p-5"
              >
                <div className="flex shrink-0 items-center justify-between gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yumm-pink/10 text-yumm-accent">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
                  </span>
                  <span className="hidden font-mono text-xs font-semibold tabular-nums text-ink-muted sm:inline">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="min-w-0 flex-1 sm:mt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="break-words font-display text-sm font-bold text-ink sm:text-base">
                      {item.title}
                    </h3>
                    <span className="font-mono text-[10px] font-semibold tabular-nums text-ink-muted sm:hidden">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1 break-words text-xs leading-relaxed text-ink-muted sm:mt-1.5 sm:text-sm">
                    {item.desc}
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