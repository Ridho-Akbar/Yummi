import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-yumm-pink text-white hover:bg-[#a83415] dark:hover:bg-[#ea613b] focus-visible:ring-yumm-pink",
  secondary:
    "border border-border-subtle bg-surface-elevated text-ink hover:bg-surface-muted focus-visible:ring-yumm-pink",
  ghost:
    "bg-transparent text-ink hover:bg-surface-muted focus-visible:ring-ink-muted",
};

export function Button({
  variant = "primary",
  loading = false,
  disabled,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2",
        "rounded-xl px-5 py-2.5",
        "font-display text-sm font-semibold",
        "transition-colors duration-200",
        "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        className
      )}
    >
      {loading && <Loader2 size={15} className="shrink-0 animate-spin" strokeWidth={2.4} />}
      {children}
    </button>
  );
}