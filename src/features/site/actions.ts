"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";
import { hashPassword } from "@/lib/password";
import {
  storeInfoFormSchema,
  heroFormSchema,
  whyChooseFormSchema,
  howToOrderFormSchema,
  testimonialsFormSchema,
  whatsappFormSchema,
  footerFormSchema,
  homepageConfigFormSchema,
  updateOrderPasswordSchema,
} from "./schema";

export interface SettingsState {
  error?: string;
  success?: string;
  fieldErrors?: Record<string, string[]>;
}

async function upsertSetting(
  key: string,
  value: unknown,
  changedBy: string
): Promise<{ error?: string }> {
  const supabase = await createClient();

  const { error } = await supabase.from("site_settings").upsert(
    {
      key,
      value: value as never,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "key" }
  );

  if (error) {
    console.error("[upsertSetting] error:", error);
    return { error: "Failed to save settings." };
  }

  await supabase.from("settings_audit_logs").insert({
    key,
    changed_by: changedBy,
    action: "update",
  });

  revalidatePath("/", "layout");
  revalidatePath("/menu");
  revalidatePath("/order");
  revalidatePath("/admin/settings");
  return {};
}

export async function updateStoreInfo(
  _prevState: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  let userId: string;
  try {
    const user = await requireAdmin();
    userId = user.id;
  } catch {
    return { error: "Access denied." };
  }

  const parsed = storeInfoFormSchema.safeParse({
    name: formData.get("name"),
    logoUrl: formData.get("logoUrl") ?? "",
    tagline: formData.get("tagline") ?? "",
    address: formData.get("address") ?? "",
    phone: formData.get("phone") ?? "",
    email: formData.get("email") ?? "",
    hours: formData.get("hours") ?? "",
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Please check the fields highlighted below.",
    };
  }

  const result = await upsertSetting("store_info", parsed.data, userId);
  if (result.error) return { error: result.error };

  return { success: "Store info & branding saved." };
}

export async function updateHero(
  _prevState: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  let userId: string;
  try {
    const user = await requireAdmin();
    userId = user.id;
  } catch {
    return { error: "Access denied." };
  }

  const metrics: { label: string; value: string }[] = [];
  for (let i = 0; i < 3; i++) {
    const label = String(formData.get(`metrics[${i}].label`) ?? "").trim();
    const value = String(formData.get(`metrics[${i}].value`) ?? "").trim();
    if (label && value) {
      metrics.push({ label, value });
    }
  }

  const promises: { title: string; detail: string }[] = [];
  for (let i = 0; i < 4; i++) {
    const title = String(formData.get(`promises[${i}].title`) ?? "").trim();
    const detail = String(formData.get(`promises[${i}].detail`) ?? "").trim();
    if (title && detail) {
      promises.push({ title, detail });
    }
  }

  const parsed = heroFormSchema.safeParse({
    kicker: formData.get("kicker") ?? "",
    tagline: formData.get("tagline"),
    subtitle: formData.get("subtitle") ?? "",
    imageUrl: formData.get("imageUrl") ?? "",
    imageBadge: formData.get("imageBadge") ?? "",
    imageCaption: formData.get("imageCaption") ?? "",
    metrics,
    promises,
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Please check the hero fields highlighted below.",
    };
  }

  const result = await upsertSetting("hero", parsed.data, userId);
  if (result.error) return { error: result.error };

  return { success: "Hero section saved." };
}

export async function updateWhyChoose(
  _prevState: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  let userId: string;
  try {
    const user = await requireAdmin();
    userId = user.id;
  } catch {
    return { error: "Access denied." };
  }

  const items: { title: string; desc: string }[] = [];
  for (let i = 0; i < 6; i++) {
    const title = formData.get(`items[${i}].title`);
    const desc = formData.get(`items[${i}].desc`);
    if (title === null && desc === null) continue;
    items.push({
      title: String(title ?? "").trim(),
      desc: String(desc ?? "").trim(),
    });
  }

  const parsed = whyChooseFormSchema.safeParse({ items });
  if (!parsed.success) {
    return { error: "Please ensure every card has a title and description." };
  }

  const result = await upsertSetting("why_choose", parsed.data.items, userId);
  if (result.error) return { error: result.error };

  return { success: "Section saved." };
}

export async function updateHowToOrder(
  _prevState: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  let userId: string;
  try {
    const user = await requireAdmin();
    userId = user.id;
  } catch {
    return { error: "Access denied." };
  }

  const items: { title: string; desc: string }[] = [];
  for (let i = 0; i < 6; i++) {
    const title = formData.get(`items[${i}].title`);
    const desc = formData.get(`items[${i}].desc`);
    if (title === null && desc === null) continue;
    items.push({
      title: String(title ?? "").trim(),
      desc: String(desc ?? "").trim(),
    });
  }

  const parsed = howToOrderFormSchema.safeParse({ items });
  if (!parsed.success) {
    return { error: "Please ensure every step has a title and description." };
  }

  const result = await upsertSetting(
    "how_to_order",
    parsed.data.items,
    userId
  );
  if (result.error) return { error: result.error };

  return { success: "Section saved." };
}

export async function updateTestimonials(
  _prevState: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  let userId: string;
  try {
    const user = await requireAdmin();
    userId = user.id;
  } catch {
    return { error: "Access denied." };
  }

  const items: { quote: string; author: string; context: string; menu: string }[] = [];
  for (let i = 0; i < 6; i++) {
    const quote = formData.get(`items[${i}].quote`);
    const author = formData.get(`items[${i}].author`);
    const context = formData.get(`items[${i}].context`);
    const menu = formData.get(`items[${i}].menu`);
    if (quote === null && author === null) continue;
    const q = String(quote ?? "").trim();
    const a = String(author ?? "").trim();
    if (!q && !a) continue;
    items.push({
      quote: q,
      author: a,
      context: String(context ?? "").trim(),
      menu: String(menu ?? "").trim(),
    });
  }

  const parsed = testimonialsFormSchema.safeParse({ items });
  if (!parsed.success) {
    return { error: "Each testimonial requires a quote and customer name." };
  }

  const result = await upsertSetting(
    "testimonials",
    parsed.data.items,
    userId
  );
  if (result.error) return { error: result.error };

  return { success: "Testimonials saved." };
}

export async function updateWhatsapp(
  _prevState: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  let userId: string;
  try {
    const user = await requireAdmin();
    userId = user.id;
  } catch {
    return { error: "Access denied." };
  }

  const parsed = whatsappFormSchema.safeParse({
    url: formData.get("url") ?? "",
    floatingEnabled: formData.get("floatingEnabled") === "on",
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Please check the WhatsApp URL.",
    };
  }

  const result = await upsertSetting("whatsapp", parsed.data, userId);
  if (result.error) return { error: result.error };

  return { success: "WhatsApp configuration saved." };
}

export async function updateFooter(
  _prevState: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  let userId: string;
  try {
    const user = await requireAdmin();
    userId = user.id;
  } catch {
    return { error: "Access denied." };
  }

  const parsed = footerFormSchema.safeParse({
    tagline: formData.get("tagline") ?? "",
    copyright: formData.get("copyright") ?? "",
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Please check the footer fields.",
    };
  }

  const result = await upsertSetting("footer", parsed.data, userId);
  if (result.error) return { error: result.error };

  return { success: "Footer settings saved." };
}

export async function updateHomepageConfig(
  _prevState: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  let userId: string;
  try {
    const user = await requireAdmin();
    userId = user.id;
  } catch {
    return { error: "Access denied." };
  }

  const parsed = homepageConfigFormSchema.safeParse({
    latestCount: formData.get("latestCount") ?? 2,
    terlarisCount: formData.get("terlarisCount") ?? 2,
    bestSellerCount: formData.get("bestSellerCount") ?? 2,
  });

  if (!parsed.success) {
    return { error: "Invalid product counts." };
  }

  const result = await upsertSetting(
    "homepage_config",
    parsed.data,
    userId
  );
  if (result.error) return { error: result.error };

  return { success: "Homepage product display saved." };
}

export async function updateOrderPassword(
  _prevState: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  let userId: string;
  try {
    const user = await requireAdmin();
    userId = user.id;
  } catch {
    return { error: "Access denied." };
  }

  const parsed = updateOrderPasswordSchema.safeParse({
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Please check the password fields.",
    };
  }

  const hash = await hashPassword(parsed.data.newPassword);

  const supabase = await createClient();
  const { error } = await supabase
    .from("site_settings")
    .upsert(
      {
        key: "order_access",
        value: {
          passwordHash: hash,
          updatedAt: new Date().toISOString(),
          updatedBy: userId,
        } as never,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" }
    );

  if (error) {
    console.error("[updateOrderPassword] error:", error);
    return { error: "Failed to save passcode. Try again." };
  }

  await supabase.from("settings_audit_logs").insert({
    key: "order_access",
    changed_by: userId,
    action: "update_password",
  });

  revalidatePath("/admin/settings");

  return {
    success: "Order access passcode updated.",
  };
}