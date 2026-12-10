"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";
import { createProductSchema, updateProductSchema } from "./schema";

export interface ProductState {
  error?: string;
  success?: string;
  fieldErrors?: Record<string, string[]>;
}

function parseFormData(formData: FormData) {
  const nameId = String(formData.get("name") ?? "").trim();
  const descId = String(formData.get("description") ?? "").trim();
  const nameEn = String(formData.get("nameEn") ?? "").trim();
  const descEn = String(formData.get("descriptionEn") ?? "").trim();

  return {
    name: nameId || nameEn,
    description: descId || descEn,
    nameEn,
    descriptionEn: descEn,
    price: formData.get("price"),
    imageUrl: formData.get("imageUrl") ?? "",
    isAvailable: formData.get("isAvailable") === "on",
    readyStock: formData.get("readyStock") ?? 0,
    dailyCapacity: formData.get("dailyCapacity") ?? 0,
    minOrderQty: formData.get("minOrderQty") ?? 1,
  };
}

async function upsertProductTranslation(
  supabase: Awaited<ReturnType<typeof createClient>>,
  productId: string,
  nameId: string,
  descriptionId: string,
  nameEn: string,
  descriptionEn: string
) {
  const { data: existingRow } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "product_translations")
    .maybeSingle();

  const currentMap =
    existingRow?.value && typeof existingRow.value === "object"
      ? ({ ...(existingRow.value as Record<string, unknown>) } as Record<string, unknown>)
      : {};

  currentMap[productId] = {
    id: { name: nameId, description: descriptionId || null },
    en: { name: nameEn, description: descriptionEn || null },
  };

  await supabase.from("site_settings").upsert(
    {
      key: "product_translations",
      value: currentMap as never,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "key" }
  );
}

export async function createProduct(
  _prevState: ProductState,
  formData: FormData
): Promise<ProductState> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  const parsed = createProductSchema.safeParse(parseFormData(formData));

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Ada data yang belum benar.",
    };
  }

  const nameId = String(formData.get("name") ?? "").trim() || parsed.data.name || "";
  const descId = String(formData.get("description") ?? "").trim();
  const nameEn = parsed.data.nameEn ?? "";
  const descEn = parsed.data.descriptionEn ?? "";

  const supabase = await createClient();
  const { data: inserted, error } = await supabase
    .from("products")
    .insert({
      name: nameId,
      description: descId || null,
      price: parsed.data.price,
      image_url: parsed.data.imageUrl || null,
      is_available: parsed.data.isAvailable,
      ready_stock: parsed.data.readyStock,
      daily_capacity: parsed.data.dailyCapacity,
      min_order_qty: parsed.data.minOrderQty,
    })
    .select("id")
    .single();

  if (error) {
    return { error: "Gagal menyimpan produk. Coba lagi." };
  }

  if (inserted?.id) {
    await upsertProductTranslation(
      supabase,
      inserted.id,
      nameId,
      descId,
      nameEn,
      descEn
    );
  }

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/menu");
  revalidatePath("/order");
  revalidatePath("/");

  return { success: "Produk berhasil ditambahkan." };
}

export async function updateProduct(
  _prevState: ProductState,
  formData: FormData
): Promise<ProductState> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  const parsed = updateProductSchema.safeParse({
    productId: formData.get("productId"),
    ...parseFormData(formData),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Ada data yang belum benar.",
    };
  }

  const nameId = String(formData.get("name") ?? "").trim() || parsed.data.name || "";
  const descId = String(formData.get("description") ?? "").trim();
  const nameEn = parsed.data.nameEn ?? "";
  const descEn = parsed.data.descriptionEn ?? "";

  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({
      name: nameId,
      description: descId || null,
      price: parsed.data.price,
      image_url: parsed.data.imageUrl || null,
      is_available: parsed.data.isAvailable,
      ready_stock: parsed.data.readyStock,
      daily_capacity: parsed.data.dailyCapacity,
      min_order_qty: parsed.data.minOrderQty,
    })
    .eq("id", parsed.data.productId);

  if (error) {
    return { error: "Gagal menyimpan perubahan. Coba lagi." };
  }

  await upsertProductTranslation(
    supabase,
    parsed.data.productId,
    nameId,
    descId,
    nameEn,
    descEn
  );

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/menu");
  revalidatePath("/order");
  revalidatePath("/");

  return { success: "Perubahan berhasil disimpan." };
}

export interface AdjustStockResult {
  error?: string;
  newStock?: number;
}

export async function adjustReadyStock(
  productId: string,
  delta: number
): Promise<AdjustStockResult> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  if (!Number.isInteger(delta)) {
    return { error: "Delta tidak valid." };
  }

  const supabase = await createClient();

  const { data: current, error: fetchError } = await supabase
    .from("products")
    .select("ready_stock")
    .eq("id", productId)
    .maybeSingle();

  if (fetchError || !current) {
    return { error: "Produk tidak ditemukan." };
  }

  const newStock = Math.max(0, current.ready_stock + delta);

  const { error: updateError } = await supabase
    .from("products")
    .update({ ready_stock: newStock })
    .eq("id", productId);

  if (updateError) {
    return { error: "Gagal menyimpan. Coba lagi." };
  }

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/menu");
  revalidatePath("/order");

  return { newStock };
}

export async function setReadyStockToZero(
  productId: string
): Promise<AdjustStockResult> {
  return adjustReadyStockFromAbsolute(productId, 0);
}

async function adjustReadyStockFromAbsolute(
  productId: string,
  value: number
): Promise<AdjustStockResult> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ ready_stock: Math.max(0, value) })
    .eq("id", productId);

  if (error) {
    return { error: "Gagal menyimpan. Coba lagi." };
  }

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/menu");
  revalidatePath("/order");

  return { newStock: Math.max(0, value) };
}

export async function updateReadyStock(
  productId: string,
  newStock: number
): Promise<AdjustStockResult> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  if (!Number.isInteger(newStock) || newStock < 0) {
    return { error: "Stok tidak valid." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ ready_stock: newStock })
    .eq("id", productId);

  if (error) {
    return { error: "Gagal menyimpan. Coba lagi." };
  }

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/menu");
  revalidatePath("/order");

  return { newStock };
}

export async function updateDailyCapacity(
  productId: string,
  newCapacity: number
): Promise<{ error?: string; newCapacity?: number }> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  if (!Number.isInteger(newCapacity) || newCapacity < 0 || newCapacity > 10000) {
    return { error: "Kuota harian tidak valid." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ daily_capacity: newCapacity })
    .eq("id", productId);

  if (error) {
    return { error: "Gagal menyimpan kuota harian. Coba lagi." };
  }

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/menu");
  revalidatePath("/order");
  revalidatePath("/");

  return { newCapacity };
}

export async function toggleProductAvailability(
  productId: string,
  isAvailable: boolean
): Promise<{ error?: string; isAvailable?: boolean }> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ is_available: isAvailable })
    .eq("id", productId);

  if (error) {
    return { error: "Gagal mengubah status produk." };
  }

  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/menu");
  revalidatePath("/order");
  revalidatePath("/");

  return { isAvailable };
}