"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type {
  OrderStatus,
  PaymentStatus,
  DateFilter,
} from "@/features/orders/queries";

interface OrderSearchBarProps {
  initialQuery: string;
  initialStatus: OrderStatus | undefined;
  initialPaymentStatus: PaymentStatus | undefined;
  initialDateFilter: DateFilter;
}

export function OrderSearchBar({
  initialQuery,
  initialStatus,
  initialPaymentStatus,
  initialDateFilter,
}: OrderSearchBarProps) {
  const router = useRouter();
  const { locale } = useLanguage();
  const isId = locale === "id";
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState<OrderStatus | undefined>(initialStatus);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus | undefined>(
    initialPaymentStatus
  );
  const [dateFilter, setDateFilter] = useState<DateFilter>(initialDateFilter);
  const [isPending, startTransition] = useTransition();
  const isFirstRender = useRef(true);
  const inputRef = useRef<HTMLInputElement>(null);

  const statusFilters: { value: OrderStatus | undefined; label: string }[] = isId
    ? [
        { value: undefined, label: "Semua status" },
        { value: "pending", label: "Pending" },
        { value: "confirmed", label: "Dikonfirmasi" },
        { value: "done", label: "Selesai" },
        { value: "cancelled", label: "Dibatalkan" },
      ]
    : [
        { value: undefined, label: "All status" },
        { value: "pending", label: "Pending" },
        { value: "confirmed", label: "Confirmed" },
        { value: "done", label: "Done" },
        { value: "cancelled", label: "Cancelled" },
      ];

  const paymentFilters: { value: PaymentStatus | undefined; label: string }[] = isId
    ? [
        { value: undefined, label: "Semua bayar" },
        { value: "unpaid", label: "Belum bayar" },
        { value: "dp", label: "DP" },
        { value: "paid", label: "Lunas" },
      ]
    : [
        { value: undefined, label: "All payment" },
        { value: "unpaid", label: "Unpaid" },
        { value: "dp", label: "Deposit" },
        { value: "paid", label: "Paid" },
      ];

  const dateFilters: { value: DateFilter; label: string }[] = isId
    ? [
        { value: "all", label: "Semua waktu" },
        { value: "today", label: "Hari ini" },
        { value: "week", label: "Minggu ini" },
        { value: "month", label: "Bulan ini" },
      ]
    : [
        { value: "all", label: "All time" },
        { value: "today", label: "Today" },
        { value: "week", label: "This week" },
        { value: "month", label: "This month" },
      ];

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      const params = new URLSearchParams();
      params.set("view", "list");
      if (query.trim()) params.set("q", query.trim());
      if (status) params.set("status", status);
      if (paymentStatus) params.set("payment", paymentStatus);
      if (dateFilter !== "all") params.set("date", dateFilter);
      startTransition(() => {
        router.replace(`/admin/orders?${params.toString()}`);
      });
    }, 350);

    return () => clearTimeout(timer);
  }, [query, status, paymentStatus, dateFilter, router]);

  useEffect(() => {
    function isTypingTarget(target: EventTarget | null): boolean {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target.isContentEditable
      );
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "/" && !isTypingTarget(e.target)) {
        e.preventDefault();
        inputRef.current?.focus();
        return;
      }
      if (e.key === "Escape") {
        const input = inputRef.current;
        if (input && document.activeElement === input) {
          if (query) setQuery("");
          else input.blur();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [query]);

  const hasActiveFilters =
    query.trim() !== "" ||
    status !== undefined ||
    paymentStatus !== undefined ||
    dateFilter !== "all";

  return (
    <div className="space-y-2.5 sm:space-y-3">
      <div className="flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isId
                ? "Cari kode, nama, HP, atau alamat..."
                : "Search order code, name, phone, or address..."
            }
            className="w-full rounded-yumm border border-border-subtle bg-surface-elevated px-3.5 py-2.5 pl-10 pr-10 font-body text-xs text-ink placeholder:text-ink-muted/60 focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20 sm:px-4 sm:py-3 sm:pl-11 sm:pr-14 sm:text-sm"
          />
          {isPending ? (
            <Loader2
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 animate-spin text-yumm-pink sm:left-4"
            />
          ) : (
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted sm:left-4"
            />
          )}
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted transition-colors hover:bg-surface-muted"
              aria-label={isId ? "Hapus pencarian" : "Clear search"}
            >
              <X size={ICON_SIZE.sm} />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-border-subtle bg-surface-muted px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-muted sm:inline-block">
              /
            </kbd>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setStatus(undefined);
              setPaymentStatus(undefined);
              setDateFilter("all");
            }}
            className="shrink-0 whitespace-nowrap rounded-yumm border border-yumm-coral/35 bg-yumm-coral/10 px-3 py-2 font-display text-xs font-semibold text-yumm-coral transition-colors hover:bg-yumm-coral/20 sm:py-3"
          >
            Reset
          </button>
        )}
      </div>

      <div className="space-y-1.5 sm:space-y-2">
        <FilterRow
          label={isId ? "Waktu" : "Time"}
          filters={dateFilters}
          activeValue={dateFilter}
          onSelect={(value) => {
            if (value) setDateFilter(value);
          }}
          activeClass="bg-yumm-pink text-white"
        />

        <FilterRow
          label={isId ? "Bayar" : "Pay"}
          filters={paymentFilters}
          activeValue={paymentStatus}
          onSelect={setPaymentStatus}
          activeClass="bg-emerald-600 text-white"
        />

        <FilterRow
          label="Status"
          filters={statusFilters}
          activeValue={status}
          onSelect={setStatus}
          activeClass="bg-yumm-lilac text-white"
        />
      </div>
    </div>
  );
}

interface FilterRowProps<T> {
  label: string;
  filters: { value: T | undefined; label: string }[];
  activeValue: T | undefined;
  onSelect: (value: T | undefined) => void;
  activeClass: string;
}

function FilterRow<T extends string>({
  label,
  filters,
  activeValue,
  onSelect,
  activeClass,
}: FilterRowProps<T>) {
  return (
    <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:gap-2 sm:pb-0">
      <span className="w-11 shrink-0 text-[10px] font-semibold uppercase tracking-wide text-ink-muted sm:w-auto sm:text-[11px]">
        {label}
      </span>
      {filters.map((filter) => {
        const active = activeValue === filter.value;
        return (
          <button
            key={filter.label}
            type="button"
            onClick={() => onSelect(filter.value)}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-display text-[11px] font-semibold transition-colors sm:px-3.5 sm:py-1.5 sm:text-xs",
              active
                ? activeClass
                : "border border-border-subtle bg-surface-elevated text-ink-muted hover:text-ink"
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}