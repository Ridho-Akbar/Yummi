import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getSiteSettings } from "@/features/site/queries";
import { getAllSocialLinks } from "@/features/social-links/queries";
import { getActiveCarouselImages } from "@/features/carousel/queries";
import { getRecentSettingsAuditLogs } from "@/features/site/audit-queries";
import { getAllFaqs } from "@/features/faqs/queries";
import { getAllPins, getAllProductsForPin } from "@/features/homepage/queries";
import { getLocale } from "@/lib/i18n/server";
import { SettingsTabs } from "@/components/admin/settings/SettingsTabs";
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
  const [settings, locale] = await Promise.all([getSiteSettings(), getLocale()]);
  return {
    title: `${locale === "id" ? "Pengaturan" : "Settings"} — ${settings.storeInfo.name}`,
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

export default async function AdminSettingsPage({
  searchParams,
}: SettingsPageProps) {
  const [params, locale] = await Promise.all([searchParams, getLocale()]);
  const isId = locale === "id";
  const tab = params.tab && VALID_TABS.includes(params.tab) ? params.tab : "store";

  const [
    settings,
    socialLinks,
    carouselImages,
    faqs,
    pins,
    products,
  ] = await Promise.all([
    getSiteSettings(),
    getAllSocialLinks(),
    getActiveCarouselImages(),
    getAllFaqs(),
    getAllPins(),
    getAllProductsForPin(),
  ]);

  const auditLogs = tab === "audit" ? await getRecentSettingsAuditLogs(30) : [];

  const categoryCounts = {
    latest: settings.homepageConfig.latestCount,
    terlaris: settings.homepageConfig.terlarisCount,
    best_seller: settings.homepageConfig.bestSellerCount,
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <header>
        <Link
          href="/admin"
          className="mb-1.5 inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-yumm-pink hover:underline"
        >
          <ArrowLeft size={12} />{" "}
          {isId ? "Kembali ke Dasbor" : "Back to Dashboard"}
        </Link>
        <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
          {isId ? "Pengaturan" : "Settings"}
        </h1>
        <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">
          {isId
            ? "Atur profil toko, logo, konten halaman depan, menu, dan keamanan."
            : "Configure store branding, logo, storefront content, menu banners, and security."}
        </p>
      </header>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
        <SettingsTabs current={tab} />

        <div className="min-w-0 flex-1">
          {tab === "store" && <StoreInfoForm initial={settings.storeInfo} />}
          {tab === "hero" && <HeroForm initial={settings.hero} />}
          {tab === "testimonials" && (
            <TestimonialsForm initialItems={settings.testimonials} />
          )}

          {tab === "why" && (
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
              titlePlaceholder={isId ? "Contoh: Konfirmasi Cepat" : "e.g. Fast Confirmation"}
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
          )}
          {tab === "how" && (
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
              titlePlaceholder={isId ? "Contoh: Pilih Hidangan" : "e.g. Pick Your Dishes"}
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
          )}

          {tab === "homepage" && (
            <HomepageConfigForm initial={settings.homepageConfig} />
          )}

          {tab === "pins" && (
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
          )}

          {tab === "whatsapp" && <WhatsappForm initial={settings.whatsapp} />}
          {tab === "social" && <SocialLinksForm initial={socialLinks} />}
          {tab === "footer" && <FooterForm initial={settings.footer} />}

          {tab === "carousel" && (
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
          )}

          {tab === "faq" && (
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
          )}

          {tab === "security" && (
            <OrderPasswordForm initial={settings.orderAccess} />
          )}
          {tab === "audit" && (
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
          )}
        </div>
      </div>
    </div>
  );
}