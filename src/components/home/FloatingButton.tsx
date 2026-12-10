"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface FloatingButtonProps {
  whatsappUrl: string;
}

export function FloatingButton({ whatsappUrl }: FloatingButtonProps) {
  const { locale } = useLanguage();
  const isId = locale === "id";
  const [mode, setMode] = useState<"whatsapp" | "top">("whatsapp");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    function handleScroll() {
      if (ticking) return;

      ticking = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY;

        if (currentY > 240) {
          setVisible(true);
        } else {
          setVisible(false);
        }

        if (Math.abs(delta) > 4) {
          setMode(delta > 0 ? "whatsapp" : "top");
          lastScrollY = currentY;
        }

        ticking = false;
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTop = mode === "top";
  const sharedClassName = cn(
    "fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6 sm:h-13 sm:w-13",
    isTop
      ? "bg-ink text-surface"
      : "bg-emerald-600 text-white shadow-emerald-600/25",
    visible
      ? "pointer-events-auto translate-y-0 opacity-100"
      : "pointer-events-none translate-y-4 opacity-0"
  );

  if (isTop) {
    return (
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={isId ? "Kembali ke atas" : "Back to top"}
        className={sharedClassName}
      >
        <ArrowUp size={ICON_SIZE.lg} strokeWidth={2.4} />
      </button>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Chat"
      className={sharedClassName}
    >
      <MessageCircle size={ICON_SIZE.lg} strokeWidth={2.4} />
    </a>
  );
}
