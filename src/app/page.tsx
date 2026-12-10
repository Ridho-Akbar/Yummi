import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { getCalendarData } from "@/features/calendar/queries";
import { getSiteSettings } from "@/features/site/queries";
import {
  resolveFooterContent,
  resolveHowToOrder,
  resolveStoreInfo,
  resolveWhyChoose,
} from "@/features/site/localize";
import { getActiveFaqs } from "@/features/faqs/queries";
import { getActiveSocialLinks } from "@/features/social-links/queries";
import { getHomepageData } from "@/features/homepage/queries";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";
import type { SiteSettings } from "@/features/site/types";

import { Navbar } from "@/components/home/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { HowToOrderSection } from "@/components/home/HowToOrderSection";
import { CalendarSection } from "@/components/home/CalendarSection";
import { FaqSection } from "@/components/home/FaqSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { FloatingButton } from "@/components/home/FloatingButton";

interface HomePageProps {
  searchParams: Promise<{ year?: string; month?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const [params, user, settings, locale] = await Promise.all([
    searchParams,
    getCurrentUser(),
    getSiteSettings(),
    getLocale(),
  ]);
  const dict = getDictionary(locale);

  const now = new Date();
  const year = params.year ? Number(params.year) : now.getFullYear();
  const month = params.month ? Number(params.month) : now.getMonth();
  const isAdmin = user?.role === "admin" || user?.role === "superadmin";

  const whatsappUrl = settings.whatsapp.url || null;
  const showFloating =
    settings.whatsapp.floatingEnabled && Boolean(whatsappUrl);

  return (
    <div className="min-h-dvh bg-surface">
      <Navbar
        user={user}
        storeName={settings.storeInfo.name}
        logoUrl={settings.storeInfo.logoUrl}
      />

      <main>
        <HeroSection
          hero={settings.hero}
          whatsappUrl={whatsappUrl}
          dict={dict}
          locale={locale}
        />

        <Suspense fallback={<HomeBodySkeleton />}>
          <HomeBodyContent
            year={year}
            month={month}
            isAdmin={isAdmin}
            settings={settings}
            dict={dict}
            locale={locale}
          />
        </Suspense>
      </main>

      {showFloating && whatsappUrl && (
        <FloatingButton whatsappUrl={whatsappUrl} />
      )}
    </div>
  );
}

async function HomeBodyContent({
  year,
  month,
  isAdmin,
  settings,
  dict,
  locale,
}: {
  year: number;
  month: number;
  isAdmin: boolean;
  settings: SiteSettings;
  dict: Dictionary;
  locale: Locale;
}) {
  const [homepageData, calendarDays, faqs, socialLinks] = await Promise.all([
    getHomepageData(),
    getCalendarData(year, month),
    getActiveFaqs(),
    getActiveSocialLinks(),
  ]);

  const resolvedStore = resolveStoreInfo(settings.storeInfo, locale);
  const resolvedWhyChoose = resolveWhyChoose(settings.whyChoose, locale);
  const resolvedHowToOrder = resolveHowToOrder(settings.howToOrder, locale);
  const resolvedFooter = resolveFooterContent(settings.footer, locale);

  return (
    <>
      <FeaturedProductsSection
        data={homepageData}
        dict={dict}
        locale={locale}
      />
      <WhyChooseSection items={resolvedWhyChoose} dict={dict} />
      <TestimonialsSection
        items={settings.testimonials}
        dict={dict}
        locale={locale}
      />
      <HowToOrderSection items={resolvedHowToOrder} dict={dict} />
      <CalendarSection
        year={year}
        month={month}
        days={calendarDays}
        isAdmin={isAdmin}
      />
      <FaqSection faqs={faqs} />
      <SiteFooter
        store={resolvedStore}
        footer={resolvedFooter}
        socialLinks={socialLinks}
        dict={dict}
      />
    </>
  );
}

function HomeBodySkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-56 animate-pulse rounded-2xl bg-surface-muted/80"
          />
        ))}
      </div>
      <div className="h-44 animate-pulse rounded-2xl bg-surface-muted/70" />
    </div>
  );
}