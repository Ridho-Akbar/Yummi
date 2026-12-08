"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ImageCropper } from "./ImageCropper";
import { uploadProductImage, deleteProductImage } from "@/lib/supabase/storage";
import { saveCarouselImage, deleteCarouselImage } from "@/features/carousel/actions";
import type { CarouselImage } from "@/features/carousel/queries";
import { useRouter } from "next/navigation";

export function CarouselManager({
  initialImages,
}: {
  initialImages: CarouselImage[];
}) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [images, setImages] = useState(initialImages);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    const url = URL.createObjectURL(file);
    setSelectedImage(url);
    e.target.value = "";
  }

  async function handleCropComplete(croppedFile: File) {
    setIsUploading(true);
    setUploadError(null);
    setSelectedImage(null);

    const res = await uploadProductImage(croppedFile);

    if (res.error || !res.url) {
      setUploadError(
        res.error || (isEn ? "Failed to upload image." : "Gagal upload gambar.")
      );
      setIsUploading(false);
      return;
    }

    const saveRes = await saveCarouselImage(res.url);

    if (saveRes.error) {
      setUploadError(saveRes.error);
    } else if (saveRes.data) {
      setImages((prev) => [...prev, saveRes.data as CarouselImage]);
      router.refresh();
    }

    setIsUploading(false);
  }

  async function confirmDelete() {
    if (!deletingId) return;
    const img = images.find((i) => i.id === deletingId);
    if (!img) return;

    setIsDeleting(true);
    setImages((prev) => prev.filter((i) => i.id !== deletingId));

    await deleteCarouselImage(deletingId, img.imageUrl);
    await deleteProductImage(img.imageUrl);

    setDeletingId(null);
    setIsDeleting(false);
    router.refresh();
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {uploadError && (
        <div className="rounded-xl border border-yumm-coral/35 bg-yumm-coral/10 px-3.5 py-2.5 text-xs text-yumm-coral">
          {uploadError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        <label className="flex aspect-[21/9] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border-subtle bg-surface-elevated transition-colors hover:border-yumm-pink hover:bg-yumm-pink/5">
          {isUploading ? (
            <>
              <Loader2 size={22} className="animate-spin text-yumm-pink" />
              <span className="font-display text-xs font-semibold text-yumm-pink">
                {isEn ? "Uploading..." : "Mengunggah..."}
              </span>
            </>
          ) : (
            <>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yumm-pink/10">
                <Plus size={18} className="text-yumm-pink" />
              </div>
              <span className="font-display text-xs font-semibold text-ink-muted">
                {isEn ? "Upload Image" : "Upload Gambar"}
              </span>
            </>
          )}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleFileSelect}
            disabled={isUploading}
          />
        </label>

        {images.map((img) => (
          <div
            key={img.id}
            className="group relative aspect-[21/9] overflow-hidden rounded-2xl border border-border-subtle bg-surface-muted shadow-sm"
          >
            <Image
              src={img.imageUrl}
              alt="Carousel"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-[#1B1917]/30 opacity-0 transition-opacity lg:group-hover:opacity-100" />
            <button
              type="button"
              onClick={() => setDeletingId(img.id)}
              className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-yumm-coral shadow-md transition-all hover:scale-110 lg:opacity-0 lg:group-hover:opacity-100"
              title={isEn ? "Delete image" : "Hapus gambar"}
              aria-label={isEn ? "Delete image" : "Hapus gambar"}
            >
              <Trash2 size={14} />
            </button>

            {deletingId === img.id && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#121110]/80 p-3 text-center backdrop-blur-md">
                <p className="text-xs font-semibold text-white">
                  {isEn ? "Delete this image?" : "Hapus gambar ini?"}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setDeletingId(null)}
                    disabled={isDeleting}
                    className="rounded-full bg-white/20 px-3 py-1.5 text-[10px] font-bold text-white hover:bg-white/30 disabled:opacity-50"
                  >
                    {isEn ? "Cancel" : "Batal"}
                  </button>
                  <button
                    type="button"
                    onClick={confirmDelete}
                    disabled={isDeleting}
                    className="flex items-center gap-1.5 rounded-full bg-yumm-coral px-3 py-1.5 text-[10px] font-bold text-white hover:bg-red-600 disabled:opacity-50"
                  >
                    {isDeleting ? (
                      <>
                        <Loader2 size={10} className="animate-spin" />
                        <span>{isEn ? "Deleting..." : "Menghapus..."}</span>
                      </>
                    ) : isEn ? (
                      "Delete"
                    ) : (
                      "Hapus"
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedImage && (
        <ImageCropper
          imageSrc={selectedImage}
          onCropComplete={handleCropComplete}
          onCancel={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
}