import { cn } from "@/lib/utils";

interface DecorProps {
  className?: string;
  onDark?: boolean;
}

export function HeroDecor({ className, onDark = false }: DecorProps) {
  const strokePrimary = onDark
    ? "text-amber-300/35"
    : "text-yumm-pink/25 dark:text-yumm-accent/25";
  const strokeSecondary = onDark
    ? "text-white/20"
    : "text-yumm-brown/20 dark:text-amber-200/15";
  const fillAccent = onDark
    ? "text-orange-400/20"
    : "text-yumm-pink/15 dark:text-yumm-accent/15";

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden select-none", className)}
    >
      {/* Top-right rotating geometric sunburst & cloche ring */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className={cn(
          "animate-decor-spin absolute -right-12 -top-12 h-44 w-44 sm:-right-10 sm:-top-10 sm:h-56 sm:w-56",
          strokePrimary
        )}
      >
        <circle
          cx="90"
          cy="90"
          r="76"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="6 8"
        />
        <circle
          cx="90"
          cy="90"
          r="54"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <path
          d="M90 8v14M90 158v14M8 90h14M158 90h14M32 32l10 10M138 138l10 10M148 32l-10 10M42 138l-10 10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Floating culinary cloche / platter emblem */}
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className={cn(
          "animate-decor-float absolute right-6 top-8 hidden h-16 w-16 lg:block",
          fillAccent
        )}
      >
        <circle cx="40" cy="40" r="34" fill="currentColor" />
        <path
          d="M24 46c0-8.837 7.163-16 16-16s16 7.163 16 16H24Z"
          stroke="currentColor"
          strokeWidth="1.75"
          className={strokePrimary}
        />
        <path
          d="M20 51h40M40 25v4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          className={strokePrimary}
        />
      </svg>

      {/* Bottom-left swaying geometric diamond + ribbon arc */}
      <svg
        viewBox="0 0 140 140"
        fill="none"
        className={cn(
          "animate-decor-sway absolute -bottom-10 -left-10 h-32 w-32 sm:h-40 sm:w-40",
          strokeSecondary
        )}
      >
        <rect
          x="32"
          y="32"
          width="76"
          height="76"
          rx="18"
          transform="rotate(18 70 70)"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M70 38l8 24 24 8-24 8-8 24-8-24-24-8 24-8 8-24Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
          className={strokePrimary}
        />
      </svg>
    </div>
  );
}

interface CornerOrbitDecorProps {
  variant?: "right" | "left";
  className?: string;
}

export function CornerOrbitDecor({
  variant = "right",
  className,
}: CornerOrbitDecorProps) {
  const isRight = variant === "right";

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden select-none", className)}
    >
      {/* Slowly rotating orbital ring */}
      <svg
        viewBox="0 0 160 160"
        fill="none"
        className={cn(
          "animate-decor-spin absolute h-36 w-36 text-yumm-pink/20 dark:text-yumm-accent/20 sm:h-48 sm:w-48",
          isRight ? "-right-14 -top-12" : "-left-14 -top-12"
        )}
      >
        <circle
          cx="80"
          cy="80"
          r="66"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeDasharray="5 9"
        />
        <circle
          cx="80"
          cy="80"
          r="46"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <polygon
          points="80,22 86,34 80,46 74,34"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      {/* Opposite corner floating leaf / spice star */}
      <svg
        viewBox="0 0 96 96"
        fill="none"
        className={cn(
          "animate-decor-float absolute bottom-4 hidden h-20 w-20 text-yumm-brown/20 dark:text-amber-300/15 md:block",
          isRight ? "left-5" : "right-5"
        )}
      >
        <path
          d="M48 16c10 14 22 22 32 32-10 10-22 18-32 32-10-14-22-22-32-32 10-10 22-18 32-32Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="48" r="6" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

export function WarmRibbonDecor({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden select-none", className)}
    >
      {/* Top-left gentle swaying geometric ribbon */}
      <svg
        viewBox="0 0 220 80"
        fill="none"
        className="animate-decor-sway absolute -left-8 top-4 h-16 w-44 text-yumm-pink/20 dark:text-yumm-accent/20 sm:h-20 sm:w-56"
      >
        <path
          d="M8 52c36-34 72 16 112-16 30-24 58-12 92 8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="6 6"
        />
        <path
          d="M20 64c34-28 68 12 104-14 26-19 54-12 82 4"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom-right floating star-diamond pair */}
      <svg
        viewBox="0 0 110 110"
        fill="none"
        className="animate-decor-float absolute -bottom-4 right-4 h-20 w-20 text-yumm-brown/20 dark:text-amber-300/15 sm:h-24 sm:w-24"
      >
        <path
          d="M55 18l7 23 23 7-23 7-7 23-7-23-23-7 23-7 7-23Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle
          cx="86"
          cy="26"
          r="5"
          stroke="currentColor"
          strokeWidth="1.3"
          className="text-yumm-pink/30 dark:text-yumm-accent/30"
        />
      </svg>
    </div>
  );
}
