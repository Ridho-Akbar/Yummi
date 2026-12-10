import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Faq } from "./types";

type FaqTranslationMap = Record<
  string,
  {
    id?: { question?: string; answer?: string };
    en?: { question?: string; answer?: string };
  }
>;

async function readFaqTranslations(): Promise<FaqTranslationMap> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "faq_translations")
    .maybeSingle();

  if (!data?.value || typeof data.value !== "object") return {};
  return data.value as FaqTranslationMap;
}

function mapFaqs(
  rows: {
    id: string;
    question: string;
    answer: string;
    sort_order: number;
    is_active: boolean;
    created_at: string | null;
  }[],
  translations: FaqTranslationMap
): Faq[] {
  return rows.map((row) => {
    const tr = translations[row.id];
    return {
      id: row.id,
      question: tr?.id?.question?.trim() || row.question,
      answer: tr?.id?.answer?.trim() || row.answer,
      questionEn: tr?.en?.question?.trim() || "",
      answerEn: tr?.en?.answer?.trim() || "",
      sortOrder: row.sort_order,
      isActive: row.is_active,
      createdAt: row.created_at ?? "",
    };
  });
}

export const getActiveFaqs = cache(async (): Promise<Faq[]> => {
  const supabase = await createClient();
  const [{ data, error }, translations] = await Promise.all([
    supabase
      .from("faqs")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    readFaqTranslations(),
  ]);

  if (error) throw error;
  return mapFaqs(data ?? [], translations);
});

export async function getAllFaqs(): Promise<Faq[]> {
  const supabase = await createClient();
  const [{ data, error }, translations] = await Promise.all([
    supabase
      .from("faqs")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    readFaqTranslations(),
  ]);

  if (error) throw error;
  return mapFaqs(data ?? [], translations);
}
