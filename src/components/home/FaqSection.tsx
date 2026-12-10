"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { getLocalizedFaq, type Faq } from "@/features/faqs/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { WarmRibbonDecor } from "@/components/decor/SectionDecorations";

interface FaqSectionProps {
  faqs: Faq[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const { dict, locale } = useLanguage();

  if (faqs.length === 0) return null;

  return (
    <section className="relative overflow-x-clip border-y border-border-subtle bg-surface-muted/50 px-4 py-8 sm:px-6 sm:py-16 lg:py-20">
      <WarmRibbonDecor />
      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="mb-5 text-center sm:mb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-accent sm:text-xs">
            {dict.faq.kicker}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
            {dict.faq.title}
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm md:text-base">
            {dict.faq.subtitle}
          </p>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            const localized = getLocalizedFaq(faq, locale);
            return (
              <article
                key={faq.id}
                className="min-w-0 overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-muted/60 sm:gap-4 sm:px-5 sm:py-4"
                >
                  <div className="flex min-w-0 flex-1 items-baseline gap-2.5 sm:gap-3">
                    <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-yumm-accent sm:text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="min-w-0 flex-1 break-words font-display text-sm font-bold leading-snug text-ink sm:text-base">
                      {localized.question}
                    </h3>
                  </div>

                  <ChevronDown
                    size={16}
                    className={cn(
                      "shrink-0 text-ink-muted transition-transform duration-200",
                      isOpen && "rotate-180 text-yumm-accent"
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-border-subtle px-4 py-3 pl-9 sm:px-5 sm:py-4 sm:pl-11">
                    <p className="whitespace-pre-wrap break-words text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {localized.answer}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}