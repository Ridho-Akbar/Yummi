import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import {
  SETTINGS_DEFAULTS,
  type SiteSettings,
  type StoreInfo,
  type HeroContent,
  type WhyChooseItem,
  type HowToOrderItem,
  type TestimonialItem,
  type WhatsappConfig,
  type FooterContent,
  type HomepageConfig,
  type OrderAccess,
} from "./types";

const readSettings = cache(async (): Promise<Record<string, unknown>> => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("key, value");

  if (error) throw error;

  const map: Record<string, unknown> = {};
  for (const row of data ?? []) {
    map[row.key] = row.value;
  }
  return map;
});

function mergeSettings(raw: Record<string, unknown>): SiteSettings {
  const rawStore = (raw.store_info as Partial<StoreInfo> | undefined) ?? {};
  const rawHero = (raw.hero as Partial<HeroContent> | undefined) ?? {};
  const rawFooter = (raw.footer as Partial<FooterContent> | undefined) ?? {};

  return {
    storeInfo: {
      ...SETTINGS_DEFAULTS.storeInfo,
      ...rawStore,
      translations: rawStore.translations,
    },
    hero: {
      ...SETTINGS_DEFAULTS.hero,
      ...rawHero,
      metrics: Array.isArray(rawHero.metrics) ? rawHero.metrics : [],
      promises: Array.isArray(rawHero.promises) ? rawHero.promises : [],
      translations: rawHero.translations,
    },
    whyChoose: Array.isArray(raw.why_choose)
      ? (raw.why_choose as WhyChooseItem[]).map((item) => ({
          title: item?.title ?? "",
          desc: item?.desc ?? "",
          titleEn: item?.titleEn ?? "",
          descEn: item?.descEn ?? "",
        }))
      : SETTINGS_DEFAULTS.whyChoose,
    howToOrder: Array.isArray(raw.how_to_order)
      ? (raw.how_to_order as HowToOrderItem[]).map((item) => ({
          title: item?.title ?? "",
          desc: item?.desc ?? "",
          titleEn: item?.titleEn ?? "",
          descEn: item?.descEn ?? "",
        }))
      : SETTINGS_DEFAULTS.howToOrder,
    testimonials: Array.isArray(raw.testimonials)
      ? raw.testimonials
          .map((item): TestimonialItem | null => {
            if (!item || typeof item !== "object") return null;
            const rec = item as Record<string, unknown>;
            const imageUrl =
              typeof rec.imageUrl === "string" ? rec.imageUrl.trim() : "";
            const postedAt =
              typeof rec.postedAt === "string" ? rec.postedAt.trim() : "";
            if (!imageUrl) return null;
            return {
              imageUrl,
              postedAt: /^\d{4}-\d{2}-\d{2}$/.test(postedAt) ? postedAt : "",
            };
          })
          .filter((item): item is TestimonialItem => item !== null)
      : SETTINGS_DEFAULTS.testimonials,
    whatsapp: {
      ...SETTINGS_DEFAULTS.whatsapp,
      ...(raw.whatsapp as Partial<WhatsappConfig> | undefined),
    },
    footer: {
      ...SETTINGS_DEFAULTS.footer,
      ...rawFooter,
      translations: rawFooter.translations,
    },
    homepageConfig: {
      ...SETTINGS_DEFAULTS.homepageConfig,
      ...(raw.homepage_config as Partial<HomepageConfig> | undefined),
    },
    orderAccess: {
      ...SETTINGS_DEFAULTS.orderAccess,
      ...(raw.order_access as Partial<OrderAccess> | undefined),
    },
  };
}

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const raw = await readSettings();
  return mergeSettings(raw);
});

export async function getSiteSettingsRaw(): Promise<Record<string, unknown>> {
  return readSettings();
}

export async function getOrderPasswordHash(): Promise<string> {
  const settings = await getSiteSettings();
  return settings.orderAccess.passwordHash ?? "";
}
