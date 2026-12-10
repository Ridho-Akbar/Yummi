"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function BrandEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      <defs>
        <linearGradient
          id="brand-crest-grad"
          x1="8"
          y1="6"
          x2="56"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="55%" stopColor="#D44B07" />
          <stop offset="100%" stopColor="#5A2810" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#brand-crest-grad)" />
      <path
        d="M23 19.5C23 17 25.5 16 25.5 13.5M32 18C32 15.2 34.5 14 34.5 11M41 19.5C41 17 43.5 16 43.5 13.5"
        stroke="#FDE68A"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M14.5 34.5C14.5 25.9 22.3 19.5 32 19.5C41.7 19.5 49.5 25.9 49.5 34.5H14.5Z"
        fill="#FDF8F2"
      />
      <circle cx="32" cy="17.5" r="2.75" fill="#FDE68A" />
      <path
        d="M12.5 38.5H51.5C50.4 45.2 42.3 50 32 50C21.7 50 13.6 45.2 12.5 38.5Z"
        fill="#FDF8F2"
        fillOpacity="0.92"
      />
      <path
        d="M21 29.5C22.4 26.2 25.8 24.2 29.5 23.7"
        stroke="#D44B07"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface BrandLogoMarkProps {
  storeName: string;
  logoUrl?: string | null;
  sizeClassName?: string;
}

export function BrandLogoMark({
  storeName,
  logoUrl,
  sizeClassName = "h-7 w-7 sm:h-8 sm:w-8",
}: BrandLogoMarkProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showCustom = Boolean(logoUrl && logoUrl.trim() && failedUrl !== logoUrl);

  return (
    <span
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl",
        sizeClassName
      )}
    >
      {showCustom ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logoUrl!}
          alt={`${storeName} logo`}
          referrerPolicy="no-referrer"
          onError={() => setFailedUrl(logoUrl ?? null)}
          className="h-full w-full object-cover"
        />
      ) : (
        <BrandEmblem />
      )}
    </span>
  );
}
