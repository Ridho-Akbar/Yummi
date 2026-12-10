"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";
import { faqListSchema } from "./schema";

export interface FaqState {
  error?: string;
  success?: string;
}

export async function saveFaqList(
  _prevState: FaqState,
  formData: FormData
): Promise<FaqState> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Akses ditolak." };
  }

  const items: {
    id: string | null;
    question: string;
    answer: string;
    questionEn: string;
    answerEn: string;
    isActive: boolean;
  }[] = [];

  for (let i = 0; i < 20; i++) {
    const question = formData.get(`items[${i}].question`);
    const questionEn = formData.get(`items[${i}].questionEn`);
    if (question === null && questionEn === null) continue;

    const id = formData.get(`items[${i}].id`);
    const qId = String(question ?? "").trim();
    const aId = String(formData.get(`items[${i}].answer`) ?? "").trim();
    const qEn = String(questionEn ?? "").trim();
    const aEn = String(formData.get(`items[${i}].answerEn`) ?? "").trim();

    items.push({
      id: id === null || id === "" ? null : String(id),
      question: qId || qEn,
      answer: aId || aEn,
      questionEn: qEn,
      answerEn: aEn,
      isActive: formData.get(`items[${i}].isActive`) === "on",
    });
  }

  const parsed = faqListSchema.safeParse({ items });
  if (!parsed.success) {
    const firstError = Object.values(
      parsed.error.flatten().fieldErrors
    )[0]?.[0];
    return { error: firstError ?? "Data tidak valid." };
  }

  const supabase = await createClient();

  const { data: existing, error: fetchError } = await supabase
    .from("faqs")
    .select("id");

  if (fetchError) {
    return { error: "Gagal memuat FAQ. Coba lagi." };
  }

  const existingIds = new Set((existing ?? []).map((r) => r.id));

  const incomingIds = new Set(
    (parsed.data.items ?? [])
      .filter((i) => i.id !== null && i.id !== undefined)
      .map((i) => i.id as string)
  );

  const toDelete = Array.from(existingIds).filter(
    (id) => !incomingIds.has(id)
  );
  if (toDelete.length > 0) {
    const { error } = await supabase.from("faqs").delete().in("id", toDelete);
    if (error) return { error: "Gagal menghapus FAQ." };
  }

  const newItems: {
    question: string;
    answer: string;
    sort_order: number;
    is_active: boolean;
    questionEn: string;
    answerEn: string;
  }[] = [];

  const existingItems: {
    id: string;
    question: string;
    answer: string;
    sort_order: number;
    is_active: boolean;
    questionEn: string;
    answerEn: string;
  }[] = [];

  (parsed.data.items ?? []).forEach((item, index) => {
    if (!item.id) {
      newItems.push({
        question: item.question,
        answer: item.answer,
        sort_order: index,
        is_active: item.isActive,
        questionEn: item.questionEn ?? "",
        answerEn: item.answerEn ?? "",
      });
    } else {
      existingItems.push({
        id: item.id,
        question: item.question,
        answer: item.answer,
        sort_order: index,
        is_active: item.isActive,
        questionEn: item.questionEn ?? "",
        answerEn: item.answerEn ?? "",
      });
    }
  });

  const translationsPayload: Record<
    string,
    {
      id: { question: string; answer: string };
      en: { question: string; answer: string };
    }
  > = {};

  if (newItems.length > 0) {
    const { data: insertedRows, error: insertError } = await supabase
      .from("faqs")
      .insert(
        newItems.map(({ question, answer, sort_order, is_active }) => ({
          question,
          answer,
          sort_order,
          is_active,
        }))
      )
      .select("id");

    if (insertError) {
      console.error("[saveFaqList] insert error:", insertError);
      return { error: "Gagal menambah FAQ. Coba lagi." };
    }

    (insertedRows ?? []).forEach((row, idx) => {
      const src = newItems[idx];
      if (row?.id && src) {
        translationsPayload[row.id] = {
          id: { question: src.question, answer: src.answer },
          en: { question: src.questionEn, answer: src.answerEn },
        };
      }
    });
  }

  if (existingItems.length > 0) {
    const { error: updateError } = await supabase.from("faqs").upsert(
      existingItems.map(({ id, question, answer, sort_order, is_active }) => ({
        id,
        question,
        answer,
        sort_order,
        is_active,
      })),
      { onConflict: "id" }
    );

    if (updateError) {
      console.error("[saveFaqList] update error:", updateError);
      return { error: "Gagal memperbarui FAQ. Coba lagi." };
    }

    for (const item of existingItems) {
      translationsPayload[item.id] = {
        id: { question: item.question, answer: item.answer },
        en: { question: item.questionEn, answer: item.answerEn },
      };
    }
  }

  const { error: transError } = await supabase.from("site_settings").upsert(
    {
      key: "faq_translations",
      value: translationsPayload as never,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "key" }
  );

  if (transError) {
    console.error("[saveFaqList] translations save error:", transError);
  }

  revalidatePath("/");
  revalidatePath("/admin/settings");

  return { success: "FAQ berhasil disimpan." };
}