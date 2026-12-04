import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/features/site/queries";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["500", "600"],
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = await getSiteSettings();
    return {
      title: `${settings.storeInfo.name} — ${
        settings.storeInfo.tagline || "Pre-order Kuliner & Masakan Segar"
      }`,
      description:
        settings.hero.subtitle ||
        "Pesan hidangan segar dan katering pilihan untuk acara spesial atau makan harianmu.",
    };
  } catch {
    return {
      title: "Yumm! — Pre-order Kuliner & Masakan Segar",
      description:
        "Pesan hidangan segar dan katering pilihan untuk acara spesial atau makan harianmu.",
    };
  }
}

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("yumm-theme");var d=document.documentElement;if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){d.classList.add("dark");}else{d.classList.remove("dark");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-surface text-ink font-body antialiased selection:bg-yumm-pink/20 selection:text-ink">
        {children}
      </body>
    </html>
  );
}