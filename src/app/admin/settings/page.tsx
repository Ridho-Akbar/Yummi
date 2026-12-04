import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/features/site/queries";
import { getAllSocialLinks } from "@/features/social-links/queries";
import { getActiveCarouselImages } from "@/features/carousel/queries";
import { getRecentSettingsAuditLogs } from "@/features/site/audit-queries";
import { getAllFaqs } from "@/features/faqs/queries";
import { getAllPins, getAllProductsForPin } from "@/features/homepage/queries";
import { getLocale } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/types";
import { SettingsTabContainer } from "@/components/admin/settings/SettingsTabContainer";
import { SettingsPanelSkeleton } from "@/components/ui/PageSkeleton";
import { StoreInfoForm } from "@/components/admin/settings/StoreInfoForm";
import { HeroForm } from "@/components/admin/settings/HeroForm";
import { RepeaterForm } from "@/components/admin/settings/RepeaterForm";
import { TestimonialsForm } from "@/components/admin/settings/TestimonialsForm";
import { WhatsappForm } from "@/components/admin/settings/WhatsappForm";
import { FooterForm } from "@/components/admin/settings/FooterForm";
import { HomepageConfigForm } from "@/components/admin/settings/HomepageConfigForm";
import { SocialLinksForm } from "@/components/admin/settings/SocialLinksForm";
import { OrderPasswordForm } from "@/components/admin/settings/OrderPasswordForm";
import { AuditLogList } from "@/components/admin/settings/AuditLogList";
import { CarouselManager } from "@/components/admin/CarouselManager";
import { FaqManager } from "@/components/admin/faqs/FaqManager";
import { HomepagePinManager } from "@/components/admin/homepage/HomepagePinManager";
import { updateWhyChoose, updateHowToOrder } from "@/features/site/actions";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Pengaturan" : "Settings",
  };
}

const VALID_TABS = [
  "store",
  "hero",
  "why",
  "testimonials",
  "how",
  "whatsapp",
  "social",
  "footer",
  "homepage",
  "pins",
  "carousel",
  "faq",
  "security",
  "audit",
];

interface SettingsPageProps {
  searchParams: Promise<{ tab?: string }>;
}

async function SettingsTabContent({
  tab,
  locale,
}: {
  tab: string;
  locale: Locale;
}) {
  const isId = locale === "id";

  if (tab === "social") {
    const socialLinks = await getAllSocialLinks();
    return <SocialLinksForm initial={socialLinks} />;
  }

  if (tab === "carousel") {
    const carouselImages = await getActiveCarouselImages();
    return (
      <div className="space-y-4 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:space-y-5 sm:p-5">
        <header>
          <h2 className="font-display text-sm font-bold text-ink sm:text-base">
            {isId ? "Gambar Carousel Menu" : "Menu Promo Carousel"}
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            {isId
              ? "Banner promo di bagian atas halaman Menu."
              : "Promotional banners displayed at the top of the Menu page (21:9 aspect)."}
          </p>
        </header>
        <CarouselManager initialImages={carouselImages} />
      </div>
    );
  }

  if (tab === "faq") {
    const faqs = await getAllFaqs();
    return (
      <div className="space-y-4 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:space-y-5 sm:p-5">
        <header>
          <h2 className="font-display text-sm font-bold text-ink sm:text-base">
            {isId ? "Pertanyaan Umum (FAQ)" : "Frequently Asked Questions"}
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            {isId
              ? "Daftar pertanyaan yang sering ditanyakan pelanggan."
              : "Manage questions and answers displayed on the homepage."}
          </p>
        </header>
        <FaqManager initial={faqs} />
      </div>
    );
  }

  if (tab === "audit") {
    const auditLogs = await getRecentSettingsAuditLogs(30);
    return (
      <div className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-5">
        <header className="mb-3.5 sm:mb-4">
          <h2 className="font-display text-sm font-bold text-ink sm:text-base">
            {isId ? "Riwayat Perubahan" : "Settings Change History"}
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            {isId
              ? "30 perubahan terakhir pada pengaturan toko."
              : "Last 30 updates to store settings."}
          </p>
        </header>
        <AuditLogList logs={auditLogs} />
      </div>
    );
  }

  if (tab === "pins") {
    const [settings, pins, products] = await Promise.all([
      getSiteSettings(),
      getAllPins(),
      getAllProductsForPin(),
    ]);
    const categoryCounts = {
      latest: settings.homepageConfig.latestCount,
      terlaris: settings.homepageConfig.terlarisCount,
      best_seller: settings.homepageConfig.bestSellerCount,
    };
    return (
      <div className="space-y-4 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:space-y-5 sm:p-5">
        <header>
          <h2 className="font-display text-sm font-bold text-ink sm:text-base">
            {isId ? "Pin Produk Unggulan" : "Featured Pinned Dishes"}
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            {isId
              ? "Tentukan produk spesifik yang tampil di halaman depan."
              : "Choose specific dishes pinned on the homepage. Empty slots fill automatically."}
          </p>
        </header>
        {products.length === 0 ? (
          <p className="text-xs text-ink-muted sm:text-sm">
            {isId ? "Belum ada produk aktif." : "No active products yet."}
          </p>
        ) : (
          <HomepagePinManager
            initialPins={pins}
            products={products}
            categoryCounts={categoryCounts}
          />
        )}
      </div>
    );
  }

  const settings = await getSiteSettings();

  if (tab === "hero") return <HeroForm initial={settings.hero} />;
  if (tab === "testimonials") {
    return <TestimonialsForm initialItems={settings.testimonials} />;
  }
  if (tab === "why") {
    return (
      <RepeaterForm
        action={updateWhyChoose}
        initialItems={settings.whyChoose}
        sectionTitle={
          isId
            ? `Kenapa Pilih ${settings.storeInfo.name}`
            : `Why Choose ${settings.storeInfo.name}`
        }
        description={
          isId
            ? `Tiga sampai enam alasan singkat kenapa pelanggan memilih ${settings.storeInfo.name}.`
            : `Three to six highlights explaining why customers trust ${settings.storeInfo.name}.`
        }
        minItems={1}
        maxItems={6}
        titlePlaceholder={
          isId ? "Contoh: Konfirmasi Cepat" : "e.g. Fast Confirmation"
        }
        descPlaceholder={
          isId
            ? "Penjelasan singkat dalam 1 kalimat"
            : "Short 1-sentence explanation"
        }
        emptyMessage={
          isId
            ? "Belum ada item. Tambah minimal 1 item untuk ditampilkan."
            : "No items yet. Add at least 1 highlight card."
        }
      />
    );
  }
  if (tab === "how") {
    return (
      <RepeaterForm
        action={updateHowToOrder}
        initialItems={settings.howToOrder}
        sectionTitle={isId ? "Cara Pesan" : "How to Order"}
        description={
          isId
            ? "Langkah-langkah yang dilakukan pelanggan untuk memesan."
            : "Step-by-step instructions shown on the homepage."
        }
        minItems={2}
        maxItems={6}
        titlePlaceholder={
          isId ? "Contoh: Pilih Hidangan" : "e.g. Pick Your Dishes"
        }
        descPlaceholder={
          isId
            ? "Penjelasan singkat dalam 1 kalimat"
            : "Short 1-sentence explanation"
        }
        emptyMessage={
          isId
            ? "Belum ada langkah. Tambah minimal 2 langkah."
            : "No steps yet. Add at least 2 ordering steps."
        }
      />
    );
  }
  if (tab === "homepage") {
    return <HomepageConfigForm initial={settings.homepageConfig} />;
  }
  if (tab === "whatsapp") return <WhatsappForm initial={settings.whatsapp} />;
  if (tab === "footer") return <FooterForm initial={settings.footer} />;
  if (tab === "security") {
    return <OrderPasswordForm initial={settings.orderAccess} />;
  }

  return <StoreInfoForm initial={settings.storeInfo} />;
}

export default async function AdminSettingsPage({
  searchParams,
}: SettingsPageProps) {
  const [params, locale] = await Promise.all([searchParams, getLocale()]);
  const isId = locale === "id";
  const tab =
    params.tab && VALID_TABS.includes(params.tab) ? params.tab : "store";

  return (
    <div className="space-y-4 sm:space-y-6">
      <header>
        <div className="mb-1 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/admin" className="hover:text-yumm-pink hover:underline">
            {isId ? "Dasbor" : "Dashboard"}
          </Link>
          <span>/</span>
          <span>{isId ? "Pengaturan" : "Settings"}</span>
        </div>
        <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
          {isId ? "Pengaturan" : "Settings"}
        </h1>
        <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
          {isId
            ? "Atur profil toko, logo, konten halaman depan, menu, dan keamanan."
            : "Configure store branding, logo, storefront content, menu banners, and security."}
        </p>
      </header>

      <SettingsTabContainer current={tab}>
        <Suspense key={tab} fallback={<SettingsPanelSkeleton />}>
          <SettingsTabContent tab={tab} locale={locale} />
        </Suspense>
      </SettingsTabContainer>
    </div>
  );
}