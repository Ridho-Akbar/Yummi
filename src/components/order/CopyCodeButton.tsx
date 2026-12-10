"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface CopyCodeButtonProps {
  code: string;
}

export function CopyCodeButton({ code }: CopyCodeButtonProps) {
  const [copied, setCopied] = useState(false);
  const { locale } = useLanguage();
  const isId = locale === "id";

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Ignore
      }
      document.body.removeChild(textarea);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border px-4 py-2",
        "font-display text-xs font-semibold transition-colors duration-200",
        copied
          ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
          : "border-yumm-pink/40 bg-surface-elevated text-yumm-pink hover:bg-yumm-pink/10 dark:text-yumm-accent"
      )}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check size={ICON_SIZE.sm} />
          <span>{isId ? "Tersalin!" : "Copied!"}</span>
        </>
      ) : (
        <>
          <Copy size={ICON_SIZE.sm} />
          <span>{isId ? "Salin kode" : "Copy code"}</span>
        </>
      )}
    </button>
  );
}