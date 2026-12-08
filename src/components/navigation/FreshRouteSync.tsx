"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const routeTimestamps = new Map<string, number>();
const STALE_REFRESH_THRESHOLD_MS = 2000;
const TAB_REFOCUS_THRESHOLD_MS = 15000;

function normalizeRouteKey(rawHref: string): string {
  const withoutHash = rawHref.split("#")[0] || "/";
  return withoutHash;
}

export function markRoutePrefetched(href: string) {
  const key = normalizeRouteKey(href);
  if (!routeTimestamps.has(key)) {
    routeTimestamps.set(key, Date.now());
  }
}

export function FreshRouteSync() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [, startRefreshTransition] = useTransition();

  const searchString = searchParams.toString();
  const currentKey = searchString ? `${pathname}?${searchString}` : pathname;

  const [navState, setNavState] = useState<{ fromKey: string } | null>(null);
  const navTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hiddenAtRef = useRef<number>(0);

  const isNavigating = navState !== null && navState.fromKey === currentKey;

  useEffect(() => {
    const now = Date.now();
    const previous = routeTimestamps.get(currentKey);
    routeTimestamps.set(currentKey, now);

    if (previous !== undefined && now - previous >= STALE_REFRESH_THRESHOLD_MS) {
      startRefreshTransition(() => {
        router.refresh();
      });
    }
  }, [currentKey, router]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        hiddenAtRef.current = Date.now();
      } else if (
        document.visibilityState === "visible" &&
        hiddenAtRef.current > 0 &&
        Date.now() - hiddenAtRef.current >= TAB_REFOCUS_THRESHOLD_MS
      ) {
        hiddenAtRef.current = 0;
        routeTimestamps.set(currentKey, Date.now());
        startRefreshTransition(() => {
          router.refresh();
        });
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [currentKey, router]);

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      try {
        const dest = new URL(anchor.href, window.location.origin);
        if (dest.origin !== window.location.origin) return;
        const destKey = `${dest.pathname}${dest.search}`;
        if (destKey === currentKey || dest.pathname === pathname && dest.search === (searchString ? `?${searchString}` : "")) {
          return;
        }

        if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
        setNavState({ fromKey: currentKey });
        navTimeoutRef.current = setTimeout(() => {
          setNavState(null);
        }, 5000);
      } catch {
        // ignore invalid URLs
      }
    };

    document.addEventListener("click", onDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", onDocumentClick, { capture: true });
      if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    };
  }, [currentKey, pathname, searchString]);

  if (!isNavigating) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2.5px] overflow-hidden bg-yumm-pink/15"
    >
      <div className="h-full w-1/2 animate-[pulse_1s_ease-in-out_infinite] rounded-r-full bg-yumm-pink shadow-[0_0_8px_var(--brand-primary)]" />
    </div>
  );
}
