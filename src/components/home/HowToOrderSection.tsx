import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HowToOrderItem } from "@/features/site/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { CornerOrbitDecor } from "@/components/decor/SectionDecorations";

interface HowToOrderSectionProps {
  items: HowToOrderItem[];
  dict: Dictionary;
}

export function HowToOrderSection({ items, dict }: HowToOrderSectionProps) {
  const list = items.length > 0 ? items : [...dict.howToOrder.defaultItems];

  return (
    <section
      id="cara-pesan"
      className="relative overflow-x-clip border-y border-border-subtle bg-surface-muted/50 bg-pattern-woven px-4 py-8 sm:px-6 sm:py-16 lg:py-20"
    >
      <CornerOrbitDecor variant="left" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-5 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-accent sm:text-xs">
              {dict.howToOrder.kicker}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
              {dict.howToOrder.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm md:text-base">
              {dict.howToOrder.subtitle}
            </p>
          </div>

          <Link
            href="/order"
            className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-xl bg-yumm-pink px-4 font-display text-xs font-semibold text-white transition-colors hover:bg-yumm-hover sm:h-11 sm:self-auto sm:px-5 sm:text-sm"
          >
            {dict.howToOrder.cta}
            <ArrowRight size={15} strokeWidth={2.2} />
          </Link>
        </div>

        <div
          className={cn(
            "grid gap-2.5 sm:grid-cols-2 sm:gap-4",
            list.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          )}
        >
          {list.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="flex min-w-0 items-start gap-3 rounded-2xl border border-border-subtle bg-surface-elevated p-3.5 sm:block sm:p-5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-yumm-pink/12 font-mono text-xs font-bold tabular-nums text-yumm-accent sm:inline-flex sm:h-auto sm:w-auto sm:bg-transparent sm:p-0 sm:uppercase sm:tracking-widest">
                <span className="hidden sm:inline">{dict.howToOrder.stepPrefix} </span>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1 sm:mt-2.5">
                <h3 className="break-words font-display text-sm font-bold text-ink sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1 break-words text-xs leading-relaxed text-ink-muted sm:mt-1.5 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}