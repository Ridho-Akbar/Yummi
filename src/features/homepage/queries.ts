import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { getSiteSettings } from "@/features/site/queries";
import { readProductTranslations } from "@/features/products/queries";
import { attachProductTranslations } from "@/features/products/translations";
import type { Product } from "@/types";
import type {
  HomepageCategory,
  HomepagePin,
  HomepageProduct,
  HomepageData,
} from "./types";

// ============================================
// ADMIN QUERIES
// ============================================

export async function getAllPins(): Promise<HomepagePin[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("homepage_pins")
    .select("*")
    .order("category")
    .order("sort_order");

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    category: row.category as HomepageCategory,
    productId: row.product_id,
    sortOrder: row.sort_order,
  }));
}

export async function getAllProductsForPin(): Promise<Product[]> {
  const supabase = await createClient();
  const [{ data, error }, translations] = await Promise.all([
    supabase
      .from("products")
      .select("*")
      .eq("is_available", true)
      .order("name"),
    readProductTranslations(),
  ]);

  if (error) throw error;
  return attachProductTranslations(data ?? [], translations);
}

// ============================================
// SHARED HELPERS
// ============================================

function mapToHomepageProduct(
  product: Product,
  category: HomepageCategory
): HomepageProduct {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    nameEn: product.nameEn,
    descriptionEn: product.descriptionEn,
    price: Number(product.price),
    imageUrl: product.image_url,
    minOrderQty: product.min_order_qty,
    category,
  };
}

// ============================================
// PUBLIC QUERY (PARALLEL + CACHED)
// ============================================

export const getHomepageData = cache(async (): Promise<HomepageData> => {
  const supabase = await createClient();

  const [settings, productsRes, pinsRes, top30Res, topAllRes, translations] =
    await Promise.all([
      getSiteSettings(),
      supabase
        .from("products")
        .select("*")
        .eq("is_available", true)
        .order("created_at", { ascending: false }),
      supabase
        .from("homepage_pins")
        .select("category, product_id, sort_order")
        .order("sort_order"),
      supabase.rpc("get_top_selling_products", {
        p_days: 30,
        p_limit: 20,
      }),
      supabase.rpc("get_top_selling_products", {
        p_days: null,
        p_limit: 20,
      }),
      readProductTranslations(),
    ]);

  if (productsRes.error) throw productsRes.error;
  if (pinsRes.error) throw pinsRes.error;

  const products = attachProductTranslations(
    productsRes.data ?? [],
    translations
  );
  const productMap = new Map<string, Product>(products.map((p) => [p.id, p]));

  const latestCount = settings.homepageConfig.latestCount ?? 3;
  const terlarisCount = settings.homepageConfig.terlarisCount ?? 3;
  const bestSellerCount = settings.homepageConfig.bestSellerCount ?? 3;

  const pinsByCategory: Record<HomepageCategory, string[]> = {
    latest: [],
    terlaris: [],
    best_seller: [],
  };

  for (const row of pinsRes.data ?? []) {
    const cat = row.category as HomepageCategory;
    if (cat in pinsByCategory) {
      pinsByCategory[cat].push(row.product_id);
    }
  }

  function resolveFromPool(
    category: HomepageCategory,
    count: number,
    fallbackIds: string[]
  ): HomepageProduct[] {
    if (count <= 0) return [];
    const seen = new Set<string>();
    const result: HomepageProduct[] = [];

    for (const id of [...pinsByCategory[category], ...fallbackIds]) {
      if (result.length >= count) break;
      if (seen.has(id)) continue;
      const product = productMap.get(id);
      if (product) {
        seen.add(id);
        result.push(mapToHomepageProduct(product, category));
      }
    }
    return result;
  }

  const latestFallbackIds = products.map((p) => p.id);
  const top30Ids = (
    (top30Res.data as { product_id: string }[] | null) ?? []
  ).map((r) => r.product_id);
  const topAllIds = (
    (topAllRes.data as { product_id: string }[] | null) ?? []
  ).map((r) => r.product_id);

  return {
    latest: resolveFromPool("latest", latestCount, latestFallbackIds),
    terlaris: resolveFromPool("terlaris", terlarisCount, [
      ...top30Ids,
      ...latestFallbackIds,
    ]),
    bestSeller: resolveFromPool("best_seller", bestSellerCount, [
      ...topAllIds,
      ...latestFallbackIds,
    ]),
  };
});
