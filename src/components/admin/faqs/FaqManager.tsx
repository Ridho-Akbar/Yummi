"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ICON_SIZE } from "@/lib/icons";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { ContentLangTabs } from "@/components/admin/ContentLangTabs";
import { saveFaqList, type FaqState } from "@/features/faqs/actions";
import type { Faq, FaqDraft } from "@/features/faqs/types";
import type { Locale } from "@/lib/i18n/types";

interface FaqManagerProps {
  initial: Faq[];
}

const initialState: FaqState = {};

function toDraft(faqs: Faq[]): FaqDraft[] {
  return faqs.map((f) => ({
    id: f.id,
    question: f.question,
    answer: f.answer,
    questionEn: f.questionEn ?? "",
    answerEn: f.answerEn ?? "",
    isActive: f.isActive,
  }));
}

export function FaqManager({ initial }: FaqManagerProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [contentLang, setContentLang] = useState<Locale>(locale);
  const editingEn = contentLang === "en";
  const [state, formAction] = useActionState(saveFaqList, initialState);
  const [items, setItems] = useState<FaqDraft[]>(toDraft(initial));

  function addItem() {
    setItems((prev) => [
      ...prev,
      {
        id: null,
        question: "",
        answer: "",
        questionEn: "",
        answerEn: "",
        isActive: true,
      },
    ]);
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function updateItem<K extends keyof FaqDraft>(
    index: number,
    field: K,
    value: FaqDraft[K]
  ) {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  }

  function moveUp(index: number) {
    if (index === 0) return;
    setItems((prev) => {
      const next = [...prev];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  }

  function moveDown(index: number) {
    if (index === items.length - 1) return;
    setItems((prev) => {
      const next = [...prev];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      return next;
    });
  }

  return (
    <form action={formAction} className="space-y-4">
      <ContentLangTabs
        value={contentLang}
        onChange={setContentLang}
        uiLocale={locale}
      />

      {items.length === 0 ? (
        <div className="rounded-yumm-lg border border-dashed border-border-subtle bg-surface-elevated px-4 py-12 text-center">
          <p className="text-sm text-ink-muted">
            {isEn
              ? "No FAQs yet. Add your first question."
              : "Belum ada FAQ. Tambah pertanyaan pertama."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className={cn(
                "rounded-yumm-lg border bg-surface-elevated p-4 shadow-sm transition-opacity",
                item.isActive
                  ? "border-border-subtle"
                  : "border-border-subtle opacity-60"
              )}
            >
              <input
                type="hidden"
                name={`items[${index}].id`}
                value={item.id ?? ""}
              />
              <input
                type="hidden"
                name={`items[${index}].question`}
                value={item.question}
              />
              <input
                type="hidden"
                name={`items[${index}].answer`}
                value={item.answer}
              />
              <input
                type="hidden"
                name={`items[${index}].questionEn`}
                value={item.questionEn}
              />
              <input
                type="hidden"
                name={`items[${index}].answerEn`}
                value={item.answerEn}
              />

              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yumm-pink/10 font-display text-xs font-bold text-yumm-pink">
                    {index + 1}
                  </span>
                  <span className="font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    FAQ {index + 1} ({editingEn ? "EN" : "ID"})
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    aria-label={isEn ? "Move up" : "Naikkan"}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronUp size={14} strokeWidth={2.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveDown(index)}
                    disabled={index === items.length - 1}
                    aria-label={isEn ? "Move down" : "Turunkan"}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronDown size={14} strokeWidth={2.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    aria-label={isEn ? "Delete FAQ" : "Hapus FAQ"}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-yumm-coral transition-colors hover:bg-yumm-coral/10"
                  >
                    <Trash2 size={14} strokeWidth={2.2} />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor={`faq-${index}-question`}
                    className="block font-display text-[10px] font-semibold uppercase tracking-wide text-ink-muted"
                  >
                    {isEn ? "Question" : "Pertanyaan"} ({editingEn ? "EN" : "ID"})
                  </label>
                  <input
                    id={`faq-${index}-question`}
                    type="text"
                    value={editingEn ? item.questionEn : item.question}
                    onChange={(e) =>
                      updateItem(
                        index,
                        editingEn ? "questionEn" : "question",
                        e.target.value
                      )
                    }
                    placeholder={
                      editingEn
                        ? item.question || "Example: How do I place an order?"
                        : "Contoh: Bagaimana cara pesan?"
                    }
                    className="w-full rounded-yumm border border-border-subtle bg-surface px-4 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/50 focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor={`faq-${index}-answer`}
                    className="block font-display text-[10px] font-semibold uppercase tracking-wide text-ink-muted"
                  >
                    {isEn ? "Answer" : "Jawaban"} ({editingEn ? "EN" : "ID"})
                  </label>
                  <textarea
                    id={`faq-${index}-answer`}
                    rows={3}
                    value={editingEn ? item.answerEn : item.answer}
                    onChange={(e) =>
                      updateItem(
                        index,
                        editingEn ? "answerEn" : "answer",
                        e.target.value
                      )
                    }
                    placeholder={
                      editingEn
                        ? item.answer || "Clear and concise English answer"
                        : "Jawaban singkat dan jelas"
                    }
                    className="w-full rounded-yumm border border-border-subtle bg-surface px-4 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/50 focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2.5">
                  <Checkbox
                    name={`items[${index}].isActive`}
                    checked={item.isActive}
                    onChange={(e) =>
                      updateItem(index, "isActive", e.target.checked)
                    }
                  />
                  <span className="text-xs text-ink-muted">
                    {isEn
                      ? "Show on homepage"
                      : "Tampilkan di halaman depan"}
                  </span>
                </label>
              </div>
            </div>
          ))}
        </div>
      )}

      {items.length < 20 && (
        <button
          type="button"
          onClick={addItem}
          className="flex w-full items-center justify-center gap-2 rounded-yumm border-2 border-dashed border-border-subtle bg-surface-elevated py-3 font-display text-sm font-semibold text-ink-muted transition-colors hover:border-yumm-pink hover:bg-yumm-pink/5 hover:text-yumm-pink"
        >
          <Plus size={ICON_SIZE.sm} strokeWidth={2.5} />
          {isEn ? "Add FAQ" : "Tambah FAQ"}
        </button>
      )}

      <div className="sticky bottom-4 z-10 flex flex-col gap-3 rounded-yumm-lg border border-border-subtle bg-surface-elevated/95 p-4 shadow-lg backdrop-blur-sm">
        <p className="text-xs text-ink-muted">
          {items.length} FAQ · {items.filter((i) => i.isActive).length}{" "}
          {isEn ? "active" : "aktif"}
        </p>

        {state.error && (
          <div className="rounded-yumm border border-yumm-coral/30 bg-yumm-coral/10 px-4 py-3 text-sm text-yumm-coral">
            {state.error}
          </div>
        )}
        {state.success && (
          <div className="rounded-yumm border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
            {state.success}
          </div>
        )}

        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </div>
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  const { locale } = useLanguage();
  const isEn = locale === "en";

  return (
    <Button type="submit" loading={pending}>
      {pending
        ? isEn
          ? "Saving..."
          : "Menyimpan..."
        : isEn
          ? "Save all"
          : "Simpan semua"}
    </Button>
  );
}
