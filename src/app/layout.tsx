import { Suspense } from "react";
import type { Metadata } from "next";
import { Fraunces, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/features/site/queries";
import { resolveHeroContent, resolveStoreInfo } from "@/features/site/localize";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { FreshRouteSync } from "@/components/navigation/FreshRouteSync";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-mono",
  weight: ["500", "600"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  try {
    const settings = await getSiteSettings();
    const storeInfo = resolveStoreInfo(settings.storeInfo, locale);
    const hero = resolveHeroContent(settings.hero, locale);
    const fallbackTagline =
      locale === "id"
        ? "Pre-order Kuliner & Masakan Segar"
        : "Fresh Pre-Order Kitchen & Catering";
    const tagline = storeInfo.tagline?.trim() || fallbackTagline;
    const description = hero.subtitle?.trim() || dict.hero.subtitle;

    return {
      title: `${storeInfo.name} — ${tagline}`,
      description,
    };
  } catch {
    return {
      title:
        locale === "id"
          ? "Yumm! — Pre-order Kuliner & Masakan Segar"
          : "Yumm! — Fresh Pre-Order Kitchen & Catering",
      description: dict.hero.subtitle,
    };
  }
}

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("yumm-theme");var d=document.documentElement;if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){d.classList.add("dark");}else{d.classList.remove("dark");}}catch(e){}})();`;

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${fraunces.variable} ${dmSans.variable} ${ibmMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-surface text-ink font-body antialiased selection:bg-yumm-pink/20 selection:text-ink">
        <LanguageProvider initialLocale={locale}>
          <Suspense fallback={null}>
            <FreshRouteSync />
          </Suspense>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}