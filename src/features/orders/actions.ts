"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser,requireAdmin  } from "@/lib/auth";
import { checkOrderRateLimit, recordOrderAttempt } from "@/lib/rate-limit";
import { checkPasswordRateLimit, recordPasswordAttempt } from "@/lib/password-rate-limit";
import { verifyPassword } from "@/lib/password";
import { getOrderPasswordHash } from "@/features/site/queries";
import { notifyNewOrder } from "@/lib/telegram";
import { revalidatePath } from "next/cache";
import { addMonthsToDateString, getWibTodayString } from "@/lib/calendar";
import { createOrderSchema, type OrderItemInput } from "./schema";

export interface CreateOrderState {
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

function aggregateItems(inputItems: OrderItemInput[]): OrderItemInput[] {
  const map = new Map<string, OrderItemInput>();
  for (const item of inputItems) {
    const existing = map.get(item.productId);
    if (existing) {
      existing.qty += item.qty;
    } else {
      map.set(item.productId, { ...item });
    }
  }
  return Array.from(map.values());
}

export async function createOrder(
  _prevState: CreateOrderState,
  formData: FormData
): Promise<CreateOrderState> {
  const rawItems = formData.get("items");
  let parsedItems: OrderItemInput[] = [];

  try {
    parsedItems = JSON.parse(String(rawItems ?? "[]"));
  } catch {
    return { error: "Format produk tidak valid." };
  }

  const parsed = createOrderSchema.safeParse({
    customerName: formData.get("customerName"),
    customerPhone: formData.get("customerPhone"),
    customerAddress: formData.get("customerAddress"),
    orderDate: formData.get("orderDate"),
    note: formData.get("note") ?? "",
    items: parsedItems,
    accessPassword: formData.get("accessPassword") ?? "",
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Ada data yang belum benar. Cek lagi ya.",
    };
  }

  const user = await getCurrentUser();
  const isAdmin = user?.role === "admin" || user?.role === "superadmin";
  const isAnonymous = !user;
  const todayWib = getWibTodayString();

  // Validasi Tanggal (WIB Asia/Jakarta): Customer/Anonim hari ini..+2 bulan, admin bebas
  if (!isAdmin) {
    const maxDateWib = addMonthsToDateString(todayWib, 2);

    if (parsed.data.orderDate < todayWib) {
      return {
        fieldErrors: { orderDate: ["Tidak bisa memesan untuk tanggal yang sudah lewat."] },
        error: "Tanggal tidak valid.",
      };
    }
    if (parsed.data.orderDate > maxDateWib) {
      return {
        fieldErrors: { orderDate: ["Pemesanan maksimal 2 bulan dari hari ini."] },
        error: "Tanggal terlalu jauh.",
      };
    }
  }

  if (isAnonymous) {
    const rate = await checkPasswordRateLimit();
    if (!rate.allowed) {
      return { error: "Terlalu banyak percobaan sandi yang salah. Coba lagi dalam 15 menit." };
    }

    const provided = parsed.data.accessPassword;
    if (!provided) {
      return {
        fieldErrors: { accessPassword: ["Sandi akses wajib diisi untuk pesanan anonim."] },
        error: "Sandi akses wajib diisi.",
      };
    }

    const hashFromDb = await getOrderPasswordHash();
    const envPassword = process.env.ADMIN_ORDER_PASSWORD ?? "";
    let passwordValid = false;

    if (hashFromDb) {
      passwordValid = await verifyPassword(provided, hashFromDb);
    } else if (envPassword) {
      passwordValid = provided === envPassword;
    } else {
      return { error: "Sandi akses belum dikonfigurasi oleh admin." };
    }

    await recordPasswordAttempt(passwordValid);

    if (!passwordValid) {
      return {
        fieldErrors: { accessPassword: ["Sandi akses salah. Minta lagi ke admin lewat WA."] },
        error: "Sandi akses salah.",
      };
    }

    const orderRate = await checkOrderRateLimit();
    if (!orderRate.allowed) {
      return { error: "Kamu baru saja mengirim pesanan. Tunggu 1 menit sebelum kirim lagi." };
    }
  }

  const supabase = await createClient();

  // Server-side schedule availability guard (non-admin cannot book closed kitchen dates)
  if (!isAdmin) {
    const { data: scheduleRow, error: scheduleError } = await supabase
      .from("schedule")
      .select("is_available, note")
      .eq("date", parsed.data.orderDate)
      .maybeSingle();

    if (scheduleError) {
      return { error: "Gagal memeriksa jadwal dapur. Coba lagi." };
    }

    if (scheduleRow && scheduleRow.is_available === false) {
      const reason = scheduleRow.note ? ` (${scheduleRow.note})` : "";
      return {
        fieldErrors: {
          orderDate: [`Dapur tutup pada tanggal ini${reason}. Pilih tanggal lain.`],
        },
        error: `Dapur tutup pada tanggal ${parsed.data.orderDate}.`,
      };
    }
  }

  const normalizedItems = aggregateItems(parsed.data.items);
  const verified = await verifyAndBuildItems(normalizedItems, parsed.data.orderDate);
  if ("error" in verified) {
    return { error: verified.error };
  }

  const { data, error } = await supabase
    .from("orders")
    .insert({
      user_id: user?.id ?? null,
      customer_name: parsed.data.customerName,
      customer_phone: parsed.data.customerPhone,
      customer_address: parsed.data.customerAddress,
      order_date: parsed.data.orderDate,
      items: verified.items,
      total: verified.total,
      note: parsed.data.note || null,
      is_anonymous: isAnonymous,
      status: "pending",
    })
    .select("id, order_code")
    .single();

  if (error || !data) {
    return { error: "Gagal menyimpan pesanan. Coba lagi sebentar." };
  }

  // Sync Ready Stock when order is for today (WIB)
  if (parsed.data.orderDate === todayWib) {
    try {
      await Promise.all(
        verified.items.map(async (item) => {
          const currentStock = verified.stockMap.get(item.productId) ?? 0;
          if (currentStock > 0) {
            const nextStock = Math.max(0, currentStock - item.qty);
            await supabase
              .from("products")
              .update({ ready_stock: nextStock })
              .eq("id", item.productId);
          }
        })
      );
      revalidatePath("/menu");
      revalidatePath("/admin/products");
    } catch (stockErr) {
      console.error("[createOrder] Failed to sync ready_stock:", stockErr);
    }
  }

  if (isAnonymous) {
    await recordOrderAttempt();
  }

  try {
    await supabase.from("notifications").insert({
      type: "new_order",
      title: `Pesanan baru: ${data.order_code}`,
      body: `${parsed.data.customerName} — Rp${verified.total.toLocaleString("id-ID")}`,
      link_url: `/admin/orders/${data.order_code}`,
    });
  } catch (notifyErr) {
    console.error("[createOrder] Failed to create notification:", notifyErr);
  }

  try {
    await createCapacityAlerts(
      supabase,
      verified.items.map((i) => i.productId),
      parsed.data.orderDate
    );
  } catch (alertErr) {
    console.error("[createOrder] Failed to check capacity alerts:", alertErr);
  }

  try {
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ??
      (await headers()).get("origin") ??
      "http://localhost:3000";

    await notifyNewOrder(
      {
        orderCode: data.order_code,
        customerName: parsed.data.customerName,
        customerPhone: parsed.data.customerPhone,
        orderDate: parsed.data.orderDate,
        total: verified.total,
        items: verified.items.map((i) => ({ name: i.name, qty: i.qty })),
        note: parsed.data.note || null,
        isAnonymous,
      },
      siteUrl
    );
  } catch (notifyErr) {
    console.error("[createOrder] Failed to send Telegram notification:", notifyErr);
  }

  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath("/");

  redirect(`/order/success?code=${data.order_code}`);
}

interface VerifiedItems {
  items: OrderItemInput[];
  total: number;
  stockMap: Map<string, number>;
}

async function verifyAndBuildItems(
  inputItems: OrderItemInput[],
  orderDate: string
): Promise<VerifiedItems | { error: string }> {
  const supabase = await createClient();
  const productIds = inputItems.map((i) => i.productId);

  const [productsResult, capacityResult] = await Promise.all([
    supabase
      .from("products")
      .select("id, name, price, is_available, ready_stock, daily_capacity, min_order_qty")
      .in("id", productIds),
    supabase.rpc("get_product_capacity_for_date", { p_order_date: orderDate }),
  ]);

  if (productsResult.error || !productsResult.data) {
    return { error: "Gagal verifikasi produk. Coba lagi." };
  }
  if (capacityResult.error) {
    return { error: "Gagal verifikasi kapasitas. Coba lagi." };
  }

  const products = productsResult.data;
  const productMap = new Map(products.map((p) => [p.id, p]));

  const capacityMap = new Map<string, { dailyCapacity: number; usedQty: number; remaining: number }>();
  for (const row of capacityResult.data ?? []) {
    capacityMap.set(row.product_id, {
      dailyCapacity: row.daily_capacity,
      usedQty: row.used_qty,
      remaining: row.remaining,
    });
  }

  const verifiedItems: OrderItemInput[] = [];
  const stockMap = new Map<string, number>();
  let total = 0;

  for (const item of inputItems) {
    const product = productMap.get(item.productId);

    if (!product) return { error: "Ada produk yang tidak ditemukan. Refresh halaman." };
    if (!product.is_available) return { error: `Produk ${product.name} sedang tidak tersedia.` };
    if (product.daily_capacity <= 0) return { error: `Produk ${product.name} sedang tidak menerima pre-order.` };
    if (item.qty > product.daily_capacity) return { error: `Produk ${product.name} maksimal ${product.daily_capacity} per hari.` };

    const minQty = product.min_order_qty ?? 1;
    if (item.qty < minQty) return { error: `Produk ${product.name} minimal ${minQty} per pesanan.` };

    const capacityInfo = capacityMap.get(product.id);
    if (capacityInfo) {
      if (capacityInfo.remaining <= 0) return { error: `Produk ${product.name} sudah penuh untuk tanggal ini. Pilih tanggal lain.` };
      if (item.qty > capacityInfo.remaining) return { error: `Produk ${product.name} hanya sisa ${capacityInfo.remaining} untuk tanggal ini.` };
    }

    const price = Number(product.price);
    verifiedItems.push({ productId: product.id, name: product.name, price, qty: item.qty });
    stockMap.set(product.id, Number(product.ready_stock ?? 0));
    total += price * item.qty;
  }

  return { items: verifiedItems, total, stockMap };
}

async function createCapacityAlerts(
  supabase: Awaited<ReturnType<typeof createClient>>,
  productIds: string[],
  orderDate: string
): Promise<void> {
  const uniqueIds = Array.from(new Set(productIds));
  if (uniqueIds.length === 0) return;

  const checks = await Promise.all(
    uniqueIds.map((productId) =>
      supabase.rpc("check_and_create_capacity_alert", {
        p_product_id: productId,
        p_order_date: orderDate,
      })
    )
  );

  const notifications = checks.flatMap(({ data, error }) => {
    if (error) return [];
    const result = data as {
      alert?: boolean;
      product_name?: string;
      used?: number;
      capacity?: number;
      utilization?: number;
    } | null;
    if (!result || !result.alert) return [];

    const used = result.used ?? 0;
    const capacity = result.capacity ?? 0;
    // check_and_create_capacity_alert returns utilization already in 0-100 scale
    const percent = Math.round(result.utilization ?? 0);

    return [
      {
        type: "system",
        title: `${result.product_name ?? "Produk"} hampir limit`,
        body: `${used} dari ${capacity} (${percent}%) untuk ${orderDate}.`,
        link_url: "/admin",
      },
    ];
  });

  if (notifications.length > 0) {
    try {
      await supabase.from("notifications").insert(notifications);
    } catch (notifyErr) {
      console.error("[createCapacityAlerts] Failed to insert notification:", notifyErr);
    }
  }
}

export async function restoreOrder(orderId: string) {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  const supabase = await createClient();

  const { data: orderRow, error: fetchError } = await supabase
    .from("orders")
    .select("id, order_date, items, status, deleted_at")
    .eq("id", orderId)
    .maybeSingle();

  if (fetchError || !orderRow || !orderRow.deleted_at) {
    return { error: "Pesanan tidak ditemukan di tempat sampah." };
  }

  // Guard daily capacity before restoring non-cancelled order
  if (orderRow.status !== "cancelled") {
    const items = Array.isArray(orderRow.items)
      ? (orderRow.items as { productId?: string; name?: string; qty?: number }[])
      : [];

    const neededByProduct = new Map<string, { name: string; qty: number }>();
    for (const item of items) {
      if (!item.productId) continue;
      const qty = Number(item.qty ?? 0);
      if (qty <= 0) continue;
      const prev = neededByProduct.get(item.productId);
      neededByProduct.set(item.productId, {
        name: item.name ?? "Produk",
        qty: (prev?.qty ?? 0) + qty,
      });
    }

    if (neededByProduct.size > 0) {
      const { data: capRows, error: capError } = await supabase.rpc(
        "get_product_capacity_for_date",
        { p_order_date: orderRow.order_date }
      );

      if (capError) {
        return { error: "Gagal memeriksa kapasitas tanggal pesanan." };
      }

      const capMap = new Map<string, { dailyCapacity: number; remaining: number }>();
      for (const row of capRows ?? []) {
        capMap.set(row.product_id, {
          dailyCapacity: row.daily_capacity,
          remaining: row.remaining,
        });
      }

      for (const [pid, needed] of neededByProduct.entries()) {
        const cap = capMap.get(pid);
        if (cap && cap.dailyCapacity > 0 && needed.qty > cap.remaining) {
          return {
            error: `Kuota ${needed.name} pada ${orderRow.order_date} tersisa ${cap.remaining} (butuh ${needed.qty}). Naikkan kuota dulu sebelum memulihkan.`,
          };
        }
      }
    }
  }

  const { error } = await supabase
    .from("orders")
    .update({ deleted_at: null })
    .eq("id", orderId);

  if (error) {
    return { error: "Gagal memulihkan pesanan." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath("/admin/orders/deleted");
  revalidatePath("/");
  return { success: true };
}