"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

function subscribe(callback: () => void) {
  window.addEventListener("yumm-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("yumm-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { dict } = useLanguage();
  const isDark = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  function toggleTheme() {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("yumm-theme", nextDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event("yumm-theme-change"));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? dict.common.lightMode : dict.common.darkMode}
      title={isDark ? dict.common.lightMode : dict.common.darkMode}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yumm-pink sm:h-10 sm:w-10 ${className}`}
    >
      {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
