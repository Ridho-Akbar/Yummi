"use client";

import { useState } from "react";
import { Check, ChevronDown, Copy, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";

interface CollapsibleCodeProps {
  title: string;
  description?: string;
  code: string;
  language?: string;
  defaultOpen?: boolean;
}

export function CollapsibleCode({
  title,
  description,
  code,
  defaultOpen = false,
}: CollapsibleCodeProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback untuk browser yang tidak izinkan clipboard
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
        // diam
      }
      document.body.removeChild(textarea);
    }
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-yumm-lg border border-border-subtle bg-surface-elevated shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start justify-between gap-2.5 px-3.5 py-3 text-left transition-colors hover:bg-surface-muted/50 sm:gap-3 sm:px-5 sm:py-4"
        aria-expanded={open}
      >
        <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yumm-lilac/15 text-yumm-lilac sm:h-7 sm:w-7">
            <Terminal size={13} strokeWidth={2.5} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="break-words font-display text-xs font-bold text-ink sm:text-sm">{title}</p>
            {description && (
              <p className="mt-0.5 break-words text-[11px] text-ink-muted sm:mt-1 sm:text-xs">{description}</p>
            )}
          </div>
        </div>
        <ChevronDown
          size={ICON_SIZE.md}
          strokeWidth={2.5}
          className={cn(
            "mt-0.5 shrink-0 text-ink-muted transition-transform duration-200 sm:mt-1",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div className="relative border-t border-border-subtle bg-surface-muted/40">
          <div className="absolute right-2.5 top-2.5 z-10 flex gap-1 sm:right-3 sm:top-3">
            <button
              type="button"
              onClick={handleCopy}
              className={cn(
                "flex h-7 items-center gap-1 rounded-yumm border border-border-subtle bg-surface-elevated px-2 sm:h-8 sm:gap-1.5 sm:px-2.5",
                "font-display text-[10px] font-semibold transition-colors sm:text-[11px]",
                copied
                  ? "border-emerald-500 text-emerald-700 dark:text-emerald-300"
                  : "text-ink-muted hover:border-yumm-pink hover:text-yumm-pink"
              )}
              aria-label="Salin kode"
            >
              {copied ? (
                <>
                  <Check size={12} strokeWidth={3} />
                  Tersalin
                </>
              ) : (
                <>
                  <Copy size={12} strokeWidth={2.5} />
                  Salin
                </>
              )}
            </button>
          </div>

          <pre className="scrollbar-yumm max-h-[420px] w-full max-w-full overflow-auto p-3.5 pr-16 sm:max-h-[500px] sm:p-5 sm:pr-20">
            <code className="font-mono text-[11px] leading-relaxed text-ink sm:text-[12px]">
              {code}
            </code>
          </pre>
        </div>
      )}
    </div>
  );
}
