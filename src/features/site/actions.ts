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
import type { StoreInfo, HeroContent, FooterContent } from "./types";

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
  revalidatePath("/terms");
  revalidatePath("/login");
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
    taglineEn: formData.get("taglineEn") ?? "",
    address: formData.get("address") ?? "",
    phone: formData.get("phone") ?? "",
    email: formData.get("email") ?? "",
    hours: formData.get("hours") ?? "",
    hoursEn: formData.get("hoursEn") ?? "",
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Please check the fields highlighted below.",
    };
  }

  const d = parsed.data;
  const payload: StoreInfo = {
    name: d.name,
    logoUrl: d.logoUrl ?? "",
    tagline: d.tagline || d.taglineEn || "",
    address: d.address ?? "",
    phone: d.phone ?? "",
    email: d.email ?? "",
    hours: d.hours || d.hoursEn || "",
    translations: {
      id: {
        tagline: d.tagline ?? "",
        hours: d.hours ?? "",
      },
      en: {
        tagline: d.taglineEn ?? "",
        hours: d.hoursEn ?? "",
      },
    },
  };

  const result = await upsertSetting("store_info", payload, userId);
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
  const metricsEn: { label: string; value: string }[] = [];
  for (let i = 0; i < 3; i++) {
    const label = String(formData.get(`metrics[${i}].label`) ?? "").trim();
    const value = String(formData.get(`metrics[${i}].value`) ?? "").trim();
    if (label && value) metrics.push({ label, value });

    const labelEn = String(formData.get(`metricsEn[${i}].label`) ?? "").trim();
    const valueEn = String(formData.get(`metricsEn[${i}].value`) ?? "").trim();
    if (labelEn && valueEn) metricsEn.push({ label: labelEn, value: valueEn });
  }

  const promises: { title: string; detail: string }[] = [];
  const promisesEn: { title: string; detail: string }[] = [];
  for (let i = 0; i < 4; i++) {
    const title = String(formData.get(`promises[${i}].title`) ?? "").trim();
    const detail = String(formData.get(`promises[${i}].detail`) ?? "").trim();
    if (title && detail) promises.push({ title, detail });

    const titleEn = String(formData.get(`promisesEn[${i}].title`) ?? "").trim();
    const detailEn = String(formData.get(`promisesEn[${i}].detail`) ?? "").trim();
    if (titleEn && detailEn) promisesEn.push({ title: titleEn, detail: detailEn });
  }

  const parsed = heroFormSchema.safeParse({
    kicker: formData.get("kicker") ?? "",
    kickerEn: formData.get("kickerEn") ?? "",
    tagline: formData.get("tagline") ?? "",
    taglineEn: formData.get("taglineEn") ?? "",
    subtitle: formData.get("subtitle") ?? "",
    subtitleEn: formData.get("subtitleEn") ?? "",
    imageUrl: formData.get("imageUrl") ?? "",
    imageBadge: formData.get("imageBadge") ?? "",
    imageBadgeEn: formData.get("imageBadgeEn") ?? "",
    imageCaption: formData.get("imageCaption") ?? "",
    imageCaptionEn: formData.get("imageCaptionEn") ?? "",
    metrics,
    metricsEn,
    promises,
    promisesEn,
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Please check the hero fields highlighted below.",
    };
  }

  const d = parsed.data;
  const payload: HeroContent = {
    kicker: d.kicker || d.kickerEn || "",
    tagline: d.tagline || d.taglineEn || "",
    subtitle: d.subtitle || d.subtitleEn || "",
    imageUrl: d.imageUrl ?? "",
    imageBadge: d.imageBadge || d.imageBadgeEn || "",
    imageCaption: d.imageCaption || d.imageCaptionEn || "",
    metrics: d.metrics.length > 0 ? d.metrics : d.metricsEn,
    promises: d.promises.length > 0 ? d.promises : d.promisesEn,
    translations: {
      id: {
        kicker: d.kicker ?? "",
        tagline: d.tagline ?? "",
        subtitle: d.subtitle ?? "",
        imageBadge: d.imageBadge ?? "",
        imageCaption: d.imageCaption ?? "",
        metrics: d.metrics,
        promises: d.promises,
      },
      en: {
        kicker: d.kickerEn ?? "",
        tagline: d.taglineEn ?? "",
        subtitle: d.subtitleEn ?? "",
        imageBadge: d.imageBadgeEn ?? "",
        imageCaption: d.imageCaptionEn ?? "",
        metrics: d.metricsEn,
        promises: d.promisesEn,
      },
    },
  };

  const result = await upsertSetting("hero", payload, userId);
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

  const items: {
    title: string;
    desc: string;
    titleEn: string;
    descEn: string;
  }[] = [];
  for (let i = 0; i < 6; i++) {
    const title = formData.get(`items[${i}].title`);
    const desc = formData.get(`items[${i}].desc`);
    const titleEn = formData.get(`items[${i}].titleEn`);
    const descEn = formData.get(`items[${i}].descEn`);
    if (title === null && desc === null && titleEn === null && descEn === null) continue;
    items.push({
      title: String(title ?? "").trim() || String(titleEn ?? "").trim(),
      desc: String(desc ?? "").trim() || String(descEn ?? "").trim(),
      titleEn: String(titleEn ?? "").trim(),
      descEn: String(descEn ?? "").trim(),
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

  const items: {
    title: string;
    desc: string;
    titleEn: string;
    descEn: string;
  }[] = [];
  for (let i = 0; i < 6; i++) {
    const title = formData.get(`items[${i}].title`);
    const desc = formData.get(`items[${i}].desc`);
    const titleEn = formData.get(`items[${i}].titleEn`);
    const descEn = formData.get(`items[${i}].descEn`);
    if (title === null && desc === null && titleEn === null && descEn === null) continue;
    items.push({
      title: String(title ?? "").trim() || String(titleEn ?? "").trim(),
      desc: String(desc ?? "").trim() || String(descEn ?? "").trim(),
      titleEn: String(titleEn ?? "").trim(),
      descEn: String(descEn ?? "").trim(),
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

  const items: { imageUrl: string; postedAt: string }[] = [];
  for (let i = 0; i < 12; i++) {
    const rawUrl = formData.get(`items[${i}].imageUrl`);
    const rawDate = formData.get(`items[${i}].postedAt`);
    if (rawUrl === null && rawDate === null) continue;
    const imageUrl = String(rawUrl ?? "").trim();
    const postedAt = String(rawDate ?? "").trim();
    if (!imageUrl && !postedAt) continue;
    items.push({ imageUrl, postedAt });
  }

  const parsed = testimonialsFormSchema.safeParse({ items });
  if (!parsed.success) {
    return {
      error: "Each testimonial requires a screenshot image and post date.",
    };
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
    taglineEn: formData.get("taglineEn") ?? "",
    copyright: formData.get("copyright") ?? "",
    copyrightEn: formData.get("copyrightEn") ?? "",
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      error: "Please check the footer fields.",
    };
  }

  const d = parsed.data;
  const payload: FooterContent = {
    tagline: d.tagline || d.taglineEn || "",
    copyright: d.copyright || d.copyrightEn || "",
    translations: {
      id: {
        tagline: d.tagline ?? "",
        copyright: d.copyright ?? "",
      },
      en: {
        tagline: d.taglineEn ?? "",
        copyright: d.copyrightEn ?? "",
      },
    },
  };

  const result = await upsertSetting("footer", payload, userId);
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