import type { Locale } from "@/lib/i18n/types";
import type {
  FooterContent,
  HeroContent,
  HowToOrderItem,
  StoreInfo,
  WhyChooseItem,
} from "./types";

const LEGACY_STORE_TAGLINES = new Set([
  "Pre-order masakan segar & katering pilihan",
  "Daily pre-order & homestyle catering kitchen",
]);

const LEGACY_HERO_TAGLINES = new Set([
  "Hidangan hangat & menu favorit untuk setiap acara",
  "Kue & roti rumahan hangat dari dapur kami",
]);

function pickLocalizedText(
  primary: string | undefined,
  secondary: string | undefined,
  fallback = ""
): string {
  const p = primary?.trim();
  if (p) return p;
  const s = secondary?.trim();
  if (s) return s;
  return fallback;
}

export function resolveStoreInfo(store: StoreInfo, locale: Locale): StoreInfo {
  const idTr = store.translations?.id;
  const enTr = store.translations?.en;

  if (locale === "en") {
    const rawTagline = store.tagline?.trim() ?? "";
    const hasEnTagline = Boolean(enTr?.tagline?.trim());
    const useLegacyFallback =
      !hasEnTagline && LEGACY_STORE_TAGLINES.has(rawTagline);

    return {
      ...store,
      tagline: useLegacyFallback
        ? ""
        : pickLocalizedText(enTr?.tagline, idTr?.tagline || store.tagline),
      hours: pickLocalizedText(enTr?.hours, idTr?.hours || store.hours),
    };
  }

  return {
    ...store,
    tagline: pickLocalizedText(idTr?.tagline, store.tagline || enTr?.tagline),
    hours: pickLocalizedText(idTr?.hours, store.hours || enTr?.hours),
  };
}

export function resolveHeroContent(hero: HeroContent, locale: Locale): HeroContent {
  const idTr = hero.translations?.id;
  const enTr = hero.translations?.en;

  if (locale === "en") {
    const hasEnTagline = Boolean(enTr?.tagline?.trim());
    const isLegacyTagline = LEGACY_HERO_TAGLINES.has(hero.tagline?.trim() ?? "");

    return {
      ...hero,
      kicker: pickLocalizedText(enTr?.kicker, ""),
      tagline: hasEnTagline
        ? enTr!.tagline!.trim()
        : isLegacyTagline
        ? ""
        : hero.tagline,
      subtitle: pickLocalizedText(enTr?.subtitle, ""),
      imageBadge: pickLocalizedText(enTr?.imageBadge, ""),
      imageCaption: pickLocalizedText(enTr?.imageCaption, ""),
      metrics: enTr?.metrics && enTr.metrics.length > 0 ? enTr.metrics : [],
      promises: enTr?.promises && enTr.promises.length > 0 ? enTr.promises : [],
    };
  }

  return {
    ...hero,
    kicker: pickLocalizedText(idTr?.kicker, hero.kicker),
    tagline: pickLocalizedText(idTr?.tagline, hero.tagline || enTr?.tagline),
    subtitle: pickLocalizedText(idTr?.subtitle, hero.subtitle),
    imageBadge: pickLocalizedText(idTr?.imageBadge, hero.imageBadge),
    imageCaption: pickLocalizedText(idTr?.imageCaption, hero.imageCaption),
    metrics:
      idTr?.metrics && idTr.metrics.length > 0 ? idTr.metrics : hero.metrics,
    promises:
      idTr?.promises && idTr.promises.length > 0 ? idTr.promises : hero.promises,
  };
}

export function resolveWhyChoose(
  items: WhyChooseItem[],
  locale: Locale
): { title: string; desc: string }[] {
  if (locale === "en") {
    const translated = items
      .map((item) => ({
        title: (item.titleEn?.trim() || item.title.trim()),
        desc: (item.descEn?.trim() || item.desc.trim()),
        hasEn: Boolean(item.titleEn?.trim() && item.descEn?.trim()),
      }));
    const anyEn = translated.some((t) => t.hasEn);
    if (!anyEn && items.length === 0) return [];
    return translated.map(({ title, desc }) => ({ title, desc }));
  }
  return items.map((item) => ({
    title: item.title,
    desc: item.desc,
  }));
}

export function resolveHowToOrder(
  items: HowToOrderItem[],
  locale: Locale
): { title: string; desc: string }[] {
  if (locale === "en") {
    return items.map((item) => ({
      title: item.titleEn?.trim() || item.title.trim(),
      desc: item.descEn?.trim() || item.desc.trim(),
    }));
  }
  return items.map((item) => ({
    title: item.title,
    desc: item.desc,
  }));
}

export function resolveFooterContent(
  footer: FooterContent,
  locale: Locale
): FooterContent {
  const idTr = footer.translations?.id;
  const enTr = footer.translations?.en;

  if (locale === "en") {
    return {
      ...footer,
      tagline: pickLocalizedText(enTr?.tagline, ""),
      copyright: pickLocalizedText(enTr?.copyright, idTr?.copyright || footer.copyright),
    };
  }

  return {
    ...footer,
    tagline: pickLocalizedText(idTr?.tagline, footer.tagline),
    copyright: pickLocalizedText(idTr?.copyright, footer.copyright || enTr?.copyright),
  };
}
