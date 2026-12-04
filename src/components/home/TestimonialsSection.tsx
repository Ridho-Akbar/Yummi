import { Quote } from "lucide-react";
import type { TestimonialItem } from "@/features/site/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface TestimonialsSectionProps {
  items: TestimonialItem[];
  dict: Dictionary;
}

export function TestimonialsSection({
  items,
  dict,
}: TestimonialsSectionProps) {
  const list = items.length > 0 ? items : [...dict.testimonials.defaultItems];

  return (
    <section className="overflow-x-clip bg-surface px-4 py-8 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 max-w-2xl sm:mb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
            {dict.testimonials.kicker}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
            {dict.testimonials.title}
          </h2>
        </div>

        {/* Horizontal snap rail on mobile for dense, non-bloated scrolling */}
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
          {list.map((item, idx) => (
            <blockquote
              key={`${item.author}-${idx}`}
              className="flex w-[275px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-border-subtle bg-surface-elevated p-4 md:w-auto md:p-5"
            >
              <div className="min-w-0">
                <Quote
                  size={16}
                  strokeWidth={2}
                  className="text-yumm-pink/70 dark:text-[#F07A56]"
                  aria-hidden
                />
                <p className="mt-2.5 break-words text-xs leading-relaxed text-ink sm:mt-3 sm:text-sm">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-3.5 min-w-0 border-t border-border-subtle pt-2.5 sm:mt-4 sm:pt-3">
                <p className="truncate font-display text-xs font-bold text-ink sm:text-sm">
                  {item.author}
                </p>
                {item.context && (
                  <p className="mt-0.5 truncate text-[11px] text-ink-muted sm:text-xs">
                    {item.context}
                  </p>
                )}
                {item.menu && (
                  <p className="mt-1 truncate font-mono text-[10px] font-medium text-yumm-pink dark:text-[#F07A56] sm:text-[11px]">
                    {dict.testimonials.menuPrefix} {item.menu}
                  </p>
                )}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
