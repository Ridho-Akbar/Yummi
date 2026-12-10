import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/types";
import {
  attachProductTranslations,
  type ProductTranslationMap,
} from "./translations";

export const readProductTranslations = cache(
  async (): Promise<ProductTranslationMap> => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", "product_translations")
      .maybeSingle();

    if (!data?.value || typeof data.value !== "object") return {};
    return data.value as ProductTranslationMap;
  }
);

export const getAllProducts = cache(async (): Promise<Product[]> => {
  const supabase = await createClient();
  const [{ data, error }, translations] = await Promise.all([
    supabase.from("products").select("*").order("name"),
    readProductTranslations(),
  ]);

  if (error) throw error;
  return attachProductTranslations(data ?? [], translations);
});