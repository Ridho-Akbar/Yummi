"use client";

import Link from "next/link";
import {
  Store,
  Sparkles,
  Heart,
  ListOrdered,
  MessageCircle,
  MessageSquareQuote,
  PanelBottom,
  LayoutGrid,
  Share2,
  Lock,
  History,
  ImageIcon,
  HelpCircle,
  Loader2,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface SettingsTabsProps {
  current: string;
  pendingTab?: string | null;
  onSelectTab?: (tabKey: string) => void;
}

export function SettingsTabs({
  current,
  pendingTab,
  onSelectTab,
}: SettingsTabsProps) {
  const { locale } = useLanguage();
  const isId = locale === "id";

  const navGroups = [
    {
      title: isId ? "Profil & Kontak" : "Profile & Contact",
      items: [
        {
          key: "store",
          label: isId ? "Info & Logo" : "Store & Logo",
          Icon: Store,
          desc: isId ? "Nama, logo, alamat, jam" : "Name, logo, hours",
        },
        {
          key: "whatsapp",
          label: "WhatsApp",
          Icon: MessageCircle,
          desc: isId ? "Nomor chat & tombol" : "Chat URL & button",
        },
        {
          key: "social",
          label: isId ? "Sosial Media" : "Social Links",
          Icon: Share2,
          desc: "Instagram, TikTok, etc.",
        },
      ],
    },
    {
      title: isId ? "Halaman Depan" : "Storefront Content",
      items: [
        {
          key: "hero",
          label: isId ? "Bagian Hero" : "Hero Section",
          Icon: Sparkles,
          desc: isId ? "Judul, foto & metrik" : "Headline, photo & metrics",
        },
        {
          key: "why",
          label: isId ? "Keunggulan" : "Why Choose",
          Icon: Heart,
          desc: isId ? "Alasan pelanggan memilih" : "Value propositions",
        },
        {
          key: "testimonials",
          label: isId ? "Testimoni" : "Testimonials",
          Icon: MessageSquareQuote,
          desc: isId ? "Screenshot ulasan" : "Feedback screenshots",
        },
        {
          key: "how",
          label: isId ? "Cara Pesan" : "How to Order",
          Icon: ListOrdered,
          desc: isId ? "Langkah pemesanan" : "Pre-order steps",
        },
        {
          key: "homepage",
          label: isId ? "Tampilan Menu" : "Featured Counts",
          Icon: LayoutGrid,
          desc: isId ? "Jumlah produk tampil" : "Homepage menu limits",
        },
        {
          key: "pins",
          label: isId ? "Pin Produk" : "Pinned Dishes",
          Icon: Star,
          desc: isId ? "Pilih menu unggulan" : "Highlight featured dishes",
        },
        {
          key: "faq",
          label: "FAQ",
          Icon: HelpCircle,
          desc: isId ? "Pertanyaan umum" : "Frequently asked questions",
        },
        {
          key: "footer",
          label: "Footer",
          Icon: PanelBottom,
          desc: isId ? "Teks bawah halaman" : "Tagline & copyright",
        },
      ],
    },
    {
      title: isId ? "Halaman Menu" : "Menu Page",
      items: [
        {
          key: "carousel",
          label: isId ? "Carousel Menu" : "Menu Carousel",
          Icon: ImageIcon,
          desc: isId ? "Banner promo menu" : "Promo banners",
        },
      ],
    },
    {
      title: isId ? "Sistem & Keamanan" : "Security & Logs",
      items: [
        {
          key: "security",
          label: isId ? "Keamanan" : "Security",
          Icon: Lock,
          desc: isId ? "Sandi akses pesanan" : "Guest order passcode",
        },
        {
          key: "audit",
          label: isId ? "Riwayat" : "Audit Log",
          Icon: History,
          desc: isId ? "Catatan perubahan" : "Change history",
        },
      ],
    },
  ];

  return (
    <>
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:hidden">
        {navGroups.flatMap((g) => g.items).map((tab) => {
          const active = current === tab.key;
          const isLoading = pendingTab === tab.key;
          return (
            <Link
              key={tab.key}
              href={`/admin/settings?tab=${tab.key}`}
              onClick={(e) => {
                if (!onSelectTab) return;
                e.preventDefault();
                onSelectTab(tab.key);
              }}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2",
                "font-display text-xs font-semibold transition-colors",
                active
                  ? "bg-yumm-pink text-white shadow-sm shadow-yumm-pink/20"
                  : "border border-border-subtle bg-surface-elevated text-ink-muted hover:bg-surface-muted hover:text-ink"
              )}
            >
              {isLoading ? (
                <Loader2 size={13} className="animate-spin" strokeWidth={2.5} />
              ) : (
                <tab.Icon size={13} strokeWidth={active ? 2.5 : 2} />
              )}
              {tab.label}
            </Link>
          );
        })}
      </div>

      <nav className="scrollbar-yumm sticky top-8 hidden max-h-[calc(100vh-6rem)] w-64 shrink-0 flex-col gap-5 overflow-y-auto pb-8 pr-2 lg:flex">
        {navGroups.map((group) => (
          <div key={group.title} className="space-y-1">
            <h3 className="px-3 text-[10px] font-bold uppercase tracking-wider text-ink-muted">
              {group.title}
            </h3>
            {group.items.map((tab) => {
              const active = current === tab.key;
              const isLoading = pendingTab === tab.key;
              return (
                <Link
                  key={tab.key}
                  href={`/admin/settings?tab=${tab.key}`}
                  onClick={(e) => {
                    if (!onSelectTab) return;
                    e.preventDefault();
                    onSelectTab(tab.key);
                  }}
                  className={cn(
                    "group flex items-start gap-3 rounded-yumm px-3 py-2.5 transition-colors",
                    active ? "bg-yumm-pink/10" : "hover:bg-surface-elevated"
                  )}
                >
                  <div
                    className={cn(
                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors",
                      active
                        ? "bg-yumm-pink text-white"
                        : "bg-surface-muted text-ink-muted group-hover:bg-border-subtle"
                    )}
                  >
                    {isLoading ? (
                      <Loader2 size={14} className="animate-spin" strokeWidth={2.5} />
                    ) : (
                      <tab.Icon size={14} strokeWidth={2.5} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p
                      className={cn(
                        "font-display text-sm font-bold",
                        active ? "text-yumm-pink dark:text-[#F07A56]" : "text-ink"
                      )}
                    >
                      {tab.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-tight text-ink-muted">
                      {tab.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </>
  );
}