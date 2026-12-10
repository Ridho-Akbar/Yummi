import { z } from "zod";

export const productSchema = z
  .object({
    name: z.string().trim().max(100, "Nama maksimal 100 karakter").optional().or(z.literal("")),
    description: z.string().trim().max(500).optional().or(z.literal("")),
    nameEn: z.string().trim().max(100, "English name max 100 characters").optional().or(z.literal("")),
    descriptionEn: z.string().trim().max(500).optional().or(z.literal("")),
    price: z.coerce
      .number()
      .min(1000, "Harga minimal Rp1.000")
      .max(100_000_000, "Harga maksimal Rp100.000.000"),
    imageUrl: z
      .string()
      .trim()
      .refine(
        (val) => {
          if (!val) return true;
          if (val.startsWith("/")) return true;
          try {
            const u = new URL(val);
            return u.protocol === "http:" || u.protocol === "https:";
          } catch {
            return false;
          }
        },
        { message: "URL atau path gambar tidak valid" }
      )
      .optional()
      .or(z.literal("")),
    isAvailable: z.coerce.boolean(),
    readyStock: z.coerce
      .number()
      .int()
      .nonnegative("Stok tidak boleh negatif"),
    dailyCapacity: z.coerce
      .number()
      .int()
      .nonnegative("Kapasitas tidak boleh negatif"),
    minOrderQty: z.coerce
      .number()
      .int()
      .min(1, "Minimum order minimal 1")
      .max(999, "Minimum order maksimal 999")
      .default(1),
  })
  .refine((d) => {
    const primary = (d.name?.trim() || d.nameEn?.trim() || "");
    return primary.length >= 2;
  }, {
    message: "Nama produk minimal 2 karakter",
    path: ["name"],
  });

export const createProductSchema = productSchema;

export const updateProductSchema = productSchema.and(
  z.object({
    productId: z.string().uuid("ID produk tidak valid"),
  })
);

export type ProductInput = z.infer<typeof productSchema>;