import type { Locale } from "@/lib/i18n/types";
import type { Database } from "@/types/database";

export interface ProductTranslation {
  name?: string;
  description?: string | null;
}

export type ProductTranslationMap = Record<
  string,
  {
    id?: ProductTranslation;
    en?: ProductTranslation;
  }
>;

export type ProductRow = Database["public"]["Tables"]["products"]["Row"] & {
  nameEn?: string | null;
  descriptionEn?: string | null;
};

export function getLocalizedProductText(
  product: {
    name: string;
    description?: string | null;
    nameEn?: string | null;
    descriptionEn?: string | null;
  },
  locale: Locale
): { name: string; description: string | null } {
  if (locale === "en") {
    return {
      name: product.nameEn?.trim() || product.name,
      description:
        product.descriptionEn?.trim() || product.description || null,
    };
  }
  return {
    name: product.name,
    description: product.description ?? null,
  };
}

export function attachProductTranslations<
  T extends { id: string; name: string; description: string | null }
>(
  rows: T[],
  translations: ProductTranslationMap
): (T & { nameEn?: string | null; descriptionEn?: string | null })[] {
  return rows.map((row) => {
    const tr = translations[row.id];
    const idName = tr?.id?.name?.trim();
    const idDesc = tr?.id?.description;
    return {
      ...row,
      name: idName || row.name,
      description:
        idDesc !== undefined && idDesc !== null && idDesc.trim() !== ""
          ? idDesc
          : row.description,
      nameEn: tr?.en?.name?.trim() || "",
      descriptionEn: tr?.en?.description?.trim() || "",
    };
  });
}
