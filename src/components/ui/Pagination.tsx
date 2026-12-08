"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
  searchParams: Record<string, string | undefined>;
}

export function Pagination({
  currentPage,
  totalPages,
  baseUrl,
  searchParams,
}: PaginationProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [pendingTarget, setPendingTarget] = useState<string | null>(null);

  if (totalPages <= 1) return null;

  function buildHref(page: number): string {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams)) {
      if (value && key !== "page") params.set(key, value);
    }
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return qs ? `${baseUrl}?${qs}` : baseUrl;
  }

  function navigateTo(targetKey: string, page: number) {
    setPendingTarget(targetKey);
    startTransition(() => {
      router.push(buildHref(page));
    });
  }

  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <nav
      className="flex items-center justify-center gap-1 pt-4"
      aria-label="Pagination"
    >
      <PageNavButton
        disabled={currentPage <= 1 || isPending}
        loading={isPending && pendingTarget === "prev"}
        onClick={() => navigateTo("prev", currentPage - 1)}
        label="←"
      />
      {pages.map((page, index) =>
        page === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="px-3 py-2 text-sm text-ink-muted"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            disabled={isPending || page === currentPage}
            onClick={() => navigateTo(String(page), page)}
            className={cn(
              "inline-flex min-w-9 items-center justify-center gap-1 rounded-yumm px-3.5 py-2 font-display text-sm font-semibold transition-colors disabled:opacity-80",
              page === currentPage
                ? "bg-yumm-pink text-white"
                : "border border-border-subtle bg-surface-elevated text-ink-muted hover:text-ink"
            )}
          >
            {isPending && pendingTarget === String(page) ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              page
            )}
          </button>
        )
      )}
      <PageNavButton
        disabled={currentPage >= totalPages || isPending}
        loading={isPending && pendingTarget === "next"}
        onClick={() => navigateTo("next", currentPage + 1)}
        label="→"
      />
    </nav>
  );
}

function PageNavButton({
  disabled,
  loading,
  onClick,
  label,
}: {
  disabled: boolean;
  loading: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex min-w-9 items-center justify-center rounded-yumm border border-border-subtle bg-surface-elevated px-3.5 py-2 font-display text-sm font-semibold transition-colors",
        disabled
          ? "cursor-default text-ink-muted/40"
          : "text-ink-muted hover:text-ink"
      )}
    >
      {loading ? <Loader2 size={14} className="animate-spin" /> : label}
    </button>
  );
}

function getVisiblePages(
  current: number,
  total: number
): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "...")[] = [1];

  if (current > 3) pages.push("...");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) pages.push(i);

  if (current < total - 2) pages.push("...");

  pages.push(total);

  return pages;
}
