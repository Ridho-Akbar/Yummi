"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImageIcon, Loader2, Trash2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { ICON_SIZE } from "@/lib/icons";
import {
  uploadProductImage,
  deleteProductImage,
  validateImageFile,
} from "@/lib/supabase/storage";

interface ImageUploadFieldProps {
  name: string;
  initialUrl?: string | null;
  error?: string;
  label?: string;
  previewAspect?: "video" | "square";
}

export function ImageUploadField({
  name,
  initialUrl,
  error,
  label = "Image",
  previewAspect = "video",
}: ImageUploadFieldProps) {
  const [url, setUrl] = useState<string>(initialUrl ?? "");
  const [uploading, setUploading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(file: File | null) {
    if (!file) return;

    const validation = validateImageFile(file);
    if (validation) {
      setLocalError(validation);
      return;
    }

    setLocalError(null);
    setUploading(true);

    const result = await uploadProductImage(file);

    if (result.error || !result.url) {
      setLocalError(result.error ?? "Upload failed.");
      setUploading(false);
      return;
    }

    if (url && url !== result.url) {
      void deleteProductImage(url);
    }

    setUrl(result.url);
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleRemove() {
    if (url) {
      void deleteProductImage(url);
    }
    setUrl("");
    setLocalError(null);
  }

  function openFilePicker() {
    inputRef.current?.click();
  }

  const displayError = error ?? localError;

  return (
    <div className="space-y-1.5">
      <label className="block font-display text-xs font-semibold uppercase tracking-wide text-ink-muted">
        {label}
      </label>

      <input type="hidden" name={name} value={url} />

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
      />

      {url ? (
        <div
          className={cn(
            "group relative overflow-hidden rounded-yumm border border-border-subtle",
            previewAspect === "square" && "w-32"
          )}
        >
          <div
            className={cn(
              "relative w-full bg-surface-muted",
              previewAspect === "square" ? "aspect-square" : "aspect-video"
            )}
          >
            <Image
              src={url}
              alt={label}
              fill
              sizes={previewAspect === "square" ? "128px" : "(max-width: 768px) 100vw, 480px"}
              className={previewAspect === "square" ? "object-contain p-2" : "object-cover"}
            />
          </div>
          <div className="absolute right-2 top-2 flex gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
            <button
              type="button"
              onClick={openFilePicker}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#1B1917] shadow-md backdrop-blur-sm transition-colors hover:bg-white"
              aria-label="Replace image"
            >
              <Upload size={13} strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-yumm-coral shadow-md backdrop-blur-sm transition-colors hover:bg-white"
              aria-label="Remove image"
            >
              <Trash2 size={13} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={openFilePicker}
          disabled={uploading}
          className={cn(
            "flex flex-col items-center justify-center gap-2 rounded-yumm border-2 border-dashed transition-colors",
            previewAspect === "square" ? "h-28 w-36 px-3 py-4" : "w-full py-7",
            uploading
              ? "cursor-wait border-border-subtle bg-surface-muted"
              : "border-border-subtle bg-surface hover:border-yumm-pink hover:bg-yumm-pink/5",
            displayError && "border-yumm-coral"
          )}
        >
          {uploading ? (
            <>
              <Loader2
                size={ICON_SIZE.lg}
                className="animate-spin text-yumm-pink"
              />
              <span className="font-display text-xs font-semibold text-ink-muted">
                Uploading...
              </span>
            </>
          ) : (
            <>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-yumm-pink/10 text-yumm-pink">
                <ImageIcon size={ICON_SIZE.md} strokeWidth={2.2} />
              </span>
              <span className="font-display text-xs font-semibold text-ink-muted">
                Upload image
              </span>
              <span className="text-[10px] text-ink-muted/70">
                JPG, PNG, WebP · max 5 MB
              </span>
            </>
          )}
        </button>
      )}

      {displayError && (
        <p className="text-xs text-yumm-coral">{displayError}</p>
      )}
    </div>
  );
}
