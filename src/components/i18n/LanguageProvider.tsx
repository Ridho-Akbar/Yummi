"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import { LOCALE_COOKIE_NAME, type Locale } from "@/lib/i18n/types";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  dict: Dictionary;
  isPending: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [isPending, startTransition] = useTransition();

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      setLocaleState(next);
      try {
        const isHttps =
          typeof window !== "undefined" &&
          window.location.protocol === "https:";
        document.cookie = `${LOCALE_COOKIE_NAME}=${next}; path=/; max-age=31536000; ${
          isHttps ? "SameSite=None; Secure; Partitioned" : "SameSite=Lax"
        }`;
        document.documentElement.lang = next;
        localStorage.setItem(LOCALE_COOKIE_NAME, next);
      } catch {
        // ignore storage errors
      }
      startTransition(() => {
        router.refresh();
      });
    },
    [locale, router]
  );

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      dict: getDictionary(locale),
      isPending,
    }),
    [locale, setLocale, isPending]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      locale: "en",
      setLocale: () => {},
      dict: getDictionary("en"),
      isPending: false,
    };
  }
  return ctx;
}
