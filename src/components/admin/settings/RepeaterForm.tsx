"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import { Button } from "@/components/ui/Button";
import { ContentLangTabs } from "@/components/admin/ContentLangTabs";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { SettingsState } from "@/features/site/actions";
import type { Locale } from "@/lib/i18n/types";

interface RepeaterItem {
  title: string;
  desc: string;
  titleEn?: string;
  descEn?: string;
}

interface RepeaterFormProps {
  action: (
    prevState: SettingsState,
    formData: FormData
  ) => Promise<SettingsState>;
  initialItems: RepeaterItem[];
  sectionTitle: string;
  description: string;
  minItems: number;
  maxItems: number;
  titlePlaceholder: string;
  descPlaceholder: string;
  emptyMessage: string;
}

const initialState: SettingsState = {};

export function RepeaterForm({
  action,
  initialItems,
  sectionTitle,
  description,
  minItems,
  maxItems,
  titlePlaceholder,
  descPlaceholder,
  emptyMessage,
}: RepeaterFormProps) {
  const [state, formAction] = useActionState(action, initialState);
  const { locale } = useLanguage();
  const [contentLang, setContentLang] = useState<Locale>(locale);
  const [items, setItems] = useState<RepeaterItem[]>(
    initialItems.length > 0
      ? initialItems.map((it) => ({
          title: it.title ?? "",
          desc: it.desc ?? "",
          titleEn: it.titleEn ?? "",
          descEn: it.descEn ?? "",
        }))
      : []
  );
  const isId = locale === "id";
  const editingEn = contentLang === "en";

  function addItem() {
    if (items.length >= maxItems) return;
    setItems((prev) => [
      ...prev,
      { title: "", desc: "", titleEn: "", descEn: "" },
    ]);
  }

  function removeItem(index: number) {
    if (items.length <= minItems) return;
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function updateItem(index: number, field: keyof RepeaterItem, value: string) {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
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
    <form
      action={formAction}
      className="space-y-5 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6"
    >
      <header>
        <h2 className="font-display text-base font-bold text-ink">
          {sectionTitle}
        </h2>
        <p className="mt-1 text-xs text-ink-muted">{description}</p>
      </header>

      <ContentLangTabs
        value={contentLang}
        onChange={setContentLang}
        uiLocale={locale}
      />

      {items.length === 0 ? (
        <div className="rounded-yumm border border-dashed border-border-subtle px-4 py-8 text-center">
          <p className="text-sm text-ink-muted">{emptyMessage}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="rounded-yumm border border-border-subtle bg-surface/50 p-4"
            >
              {/* Always submit both ID and EN fields */}
              <input type="hidden" name={`items[${index}].title`} value={item.title} />
              <input type="hidden" name={`items[${index}].desc`} value={item.desc} />
              <input
                type="hidden"
                name={`items[${index}].titleEn`}
                value={item.titleEn ?? ""}
              />
              <input
                type="hidden"
                name={`items[${index}].descEn`}
                value={item.descEn ?? ""}
              />

              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yumm-pink/10 font-display text-xs font-bold text-yumm-pink">
                    {index + 1}
                  </span>
                  <span className="font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Item {index + 1} ({editingEn ? "EN" : "ID"})
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    aria-label={isId ? "Naikkan" : "Move up"}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => moveDown(index)}
                    disabled={index === items.length - 1}
                    aria-label={isId ? "Turunkan" : "Move down"}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    disabled={items.length <= minItems}
                    aria-label={isId ? "Hapus item" : "Remove item"}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-yumm-coral transition-colors hover:bg-yumm-coral/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Trash2 size={14} strokeWidth={2.2} />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor={`item-${index}-title`}
                    className="block font-display text-[10px] font-semibold uppercase tracking-wide text-ink-muted"
                  >
                    {isId ? "Judul" : "Title"} ({editingEn ? "EN" : "ID"})
                  </label>
                  <input
                    id={`item-${index}-title`}
                    type="text"
                    value={editingEn ? (item.titleEn ?? "") : item.title}
                    onChange={(e) =>
                      updateItem(
                        index,
                        editingEn ? "titleEn" : "title",
                        e.target.value
                      )
                    }
                    placeholder={
                      editingEn
                        ? item.title || "English title..."
                        : titlePlaceholder
                    }
                    className="w-full rounded-yumm border border-border-subtle bg-surface-elevated px-4 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/50 focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor={`item-${index}-desc`}
                    className="block font-display text-[10px] font-semibold uppercase tracking-wide text-ink-muted"
                  >
                    {isId ? "Deskripsi" : "Description"} ({editingEn ? "EN" : "ID"})
                  </label>
                  <textarea
                    id={`item-${index}-desc`}
                    rows={2}
                    value={editingEn ? (item.descEn ?? "") : item.desc}
                    onChange={(e) =>
                      updateItem(
                        index,
                        editingEn ? "descEn" : "desc",
                        e.target.value
                      )
                    }
                    placeholder={
                      editingEn
                        ? item.desc || "English description..."
                        : descPlaceholder
                    }
                    className="w-full rounded-yumm border border-border-subtle bg-surface-elevated px-4 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/50 focus:border-yumm-pink focus:outline-hidden focus:ring-2 focus:ring-yumm-pink/20"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {items.length < maxItems && (
        <button
          type="button"
          onClick={addItem}
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-yumm border-2 border-dashed border-border-subtle py-3",
            "font-display text-sm font-semibold text-ink-muted transition-colors",
            "hover:border-yumm-pink hover:bg-yumm-pink/5 hover:text-yumm-pink"
          )}
        >
          <Plus size={ICON_SIZE.sm} strokeWidth={2.5} />
          {isId ? "Tambah item" : "Add item"}
        </button>
      )}

      <p className="text-xs text-ink-muted">
        {isId
          ? `${items.length} dari maksimal ${maxItems} item`
          : `${items.length} of max ${maxItems} items`}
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
        <SubmitButton
          savingLabel={isId ? "Menyimpan..." : "Saving..."}
          label={isId ? "Simpan" : "Save"}
        />
      </div>
    </form>
  );
}

function SubmitButton({
  savingLabel,
  label,
}: {
  savingLabel: string;
  label: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" loading={pending}>
      {pending ? savingLabel : label}
    </Button>
  );
}
