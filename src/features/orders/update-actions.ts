"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";
import { updateOrderSchema, deleteOrderSchema } from "./update-schema";
import type { OrderItemInput } from "./schema";

export interface UpdateOrderState {
  error?: string;
  success?: string;
  fieldErrors?: Record<string, string[]>;
}

interface RpcUpdateResult {
  success?: boolean;
  error?: string;
  total?: number;
}

export async function updateOrder(
  _prevState: UpdateOrderState,
  formData: FormData
): Promise<UpdateOrderState> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  const rawItems = formData.get("items");
  let parsedItems: OrderItemInput[] = [];

  try {
    parsedItems = JSON.parse(String(rawItems ?? "[]"));
  } catch {
    return { error: "Format produk tidak valid." };
  }

  const parsed = updateOrderSchema.safeParse({
    orderId: formData.get("orderId"),
    customerName: formData.get("customerName"),
    customerPhone: formData.get("customerPhone"),
    customerAddress: formData.get("customerAddress"),
    orderDate: formData.get("orderDate"),
    note: formData.get("note") ?? "",
    items: parsedItems,
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Ada data yang belum benar.",
    };
  }

  const supabase = await createClient();

  const { data: existingOrder } = await supabase
    .from("orders")
    .select("id, order_code, order_date, status, items")
    .eq("id", parsed.data.orderId)
    .is("deleted_at", null)
    .maybeSingle();

  if (!existingOrder) {
    return { error: "Pesanan tidak ditemukan." };
  }

  // Merge duplicate productIds
  const mergedMap = new Map<string, OrderItemInput>();
  for (const item of parsed.data.items) {
    const prev = mergedMap.get(item.productId);
    if (prev) prev.qty += item.qty;
    else mergedMap.set(item.productId, { ...item });
  }
  const mergedItems = Array.from(mergedMap.values());

  // Validate daily capacity for non-cancelled orders when items or date are updated
  if (existingOrder.status !== "cancelled") {
    const effectiveItems =
      existingOrder.status === "pending"
        ? mergedItems
        : ((existingOrder.items ?? []) as { productId: string; name: string; qty: number }[]);

    if (effectiveItems.length > 0) {
      const targetDate = parsed.data.orderDate;
      const [{ data: capRows }, { data: prods }] = await Promise.all([
        supabase.rpc("get_product_capacity_for_date", { p_order_date: targetDate }),
        supabase
          .from("products")
          .select("id, name, daily_capacity, min_order_qty")
          .in("id", effectiveItems.map((i) => i.productId)),
      ]);

      const prodMap = new Map((prods ?? []).map((p) => [p.id, p]));
      const capMap = new Map<string, { dailyCapacity: number; remaining: number }>();
      for (const r of capRows ?? []) {
        capMap.set(r.product_id, {
          dailyCapacity: r.daily_capacity,
          remaining: r.remaining,
        });
      }

      const oldQtyOnSameDate = new Map<string, number>();
      if (existingOrder.order_date === targetDate) {
        const oldList = Array.isArray(existingOrder.items)
          ? (existingOrder.items as { productId?: string; qty?: number }[])
          : [];
        for (const oldItem of oldList) {
          if (!oldItem.productId) continue;
          oldQtyOnSameDate.set(
            oldItem.productId,
            (oldQtyOnSameDate.get(oldItem.productId) ?? 0) + Number(oldItem.qty ?? 0)
          );
        }
      }

      for (const item of effectiveItems) {
        const prod = prodMap.get(item.productId);
        if (existingOrder.status === "pending" && prod) {
          const minQty = prod.min_order_qty ?? 1;
          if (item.qty < minQty) {
            return { error: `Produk ${prod.name} minimal ${minQty} per pesanan.` };
          }
        }
        const cap = capMap.get(item.productId);
        if (cap && cap.dailyCapacity > 0) {
          const allowedRemaining = cap.remaining + (oldQtyOnSameDate.get(item.productId) ?? 0);
          if (item.qty > allowedRemaining) {
            return {
              error: `Kuota ${prod?.name ?? item.name} pada ${targetDate} tersisa ${allowedRemaining}.`,
            };
          }
        }
      }
    }
  }

  const { data, error } = await supabase.rpc("update_order_data", {
    p_order_id: parsed.data.orderId,
    p_customer_name: parsed.data.customerName,
    p_customer_phone: parsed.data.customerPhone,
    p_customer_address: parsed.data.customerAddress,
    p_order_date: parsed.data.orderDate,
    p_note: parsed.data.note ?? "",
    p_items: mergedItems,
  });

  if (error) {
    return { error: "Gagal menyimpan perubahan. Coba lagi." };
  }

  const result = data as RpcUpdateResult | null;

  if (!result) {
    return { error: "Respons server tidak dikenali." };
  }

  if (result.error) {
    return { error: result.error };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${existingOrder.order_code}`);
  revalidatePath("/");

  return { success: "Perubahan berhasil disimpan." };
}

export interface DeleteOrderState {
  error?: string;
}

export async function deleteOrder(
  _prevState: DeleteOrderState,
  formData: FormData
): Promise<DeleteOrderState> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  const parsed = deleteOrderSchema.safeParse({
    orderId: formData.get("orderId"),
  });

  if (!parsed.success) {
    return { error: "ID pesanan tidak valid." };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.rpc("soft_delete_order", {
    p_order_id: parsed.data.orderId,
  });

  if (error) {
    return { error: "Gagal menghapus pesanan. Coba lagi." };
  }

  const result = data as { success?: boolean; error?: string } | null;

  if (!result || result.error) {
    return { error: result?.error ?? "Respons server tidak dikenali." };
  }

  revalidatePath("/admin/orders");
  revalidatePath("/");

  redirect("/admin/orders");
}