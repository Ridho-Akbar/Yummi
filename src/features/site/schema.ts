import { z } from "zod";

const storeInfoSchema = z.object({
  name: z.string().trim().min(1, "Store name is required").max(80),
  logoUrl: z
    .string()
    .trim()
    .max(500)
    .optional()
    .or(z.literal("")),
  tagline: z.string().trim().max(160).optional().or(z.literal("")),
  taglineEn: z.string().trim().max(160).optional().or(z.literal("")),
  address: z.string().trim().max(300).optional().or(z.literal("")),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  email: z
    .string()
    .trim()
    .email("Invalid email")
    .optional()
    .or(z.literal("")),
  hours: z.string().trim().max(200).optional().or(z.literal("")),
  hoursEn: z.string().trim().max(200).optional().or(z.literal("")),
});

const heroMetricSchema = z.object({
  label: z.string().trim().min(1).max(40),
  value: z.string().trim().min(1).max(40),
});

const heroPromiseSchema = z.object({
  title: z.string().trim().min(1).max(60),
  detail: z.string().trim().min(1).max(160),
});

const heroSchema = z
  .object({
    kicker: z.string().trim().max(80).optional().or(z.literal("")),
    kickerEn: z.string().trim().max(80).optional().or(z.literal("")),
    tagline: z.string().trim().max(160).optional().or(z.literal("")),
    taglineEn: z.string().trim().max(160).optional().or(z.literal("")),
    subtitle: z.string().trim().max(300).optional().or(z.literal("")),
    subtitleEn: z.string().trim().max(300).optional().or(z.literal("")),
    imageUrl: z.string().trim().max(500).optional().or(z.literal("")),
    imageBadge: z.string().trim().max(60).optional().or(z.literal("")),
    imageBadgeEn: z.string().trim().max(60).optional().or(z.literal("")),
    imageCaption: z.string().trim().max(160).optional().or(z.literal("")),
    imageCaptionEn: z.string().trim().max(160).optional().or(z.literal("")),
    metrics: z.array(heroMetricSchema).max(3).default([]),
    metricsEn: z.array(heroMetricSchema).max(3).default([]),
    promises: z.array(heroPromiseSchema).max(4).default([]),
    promisesEn: z.array(heroPromiseSchema).max(4).default([]),
  })
  .refine((d) => Boolean(d.tagline?.trim() || d.taglineEn?.trim()), {
    message: "Tagline is required in at least one language",
    path: ["tagline"],
  });

const whyChooseItemSchema = z.object({
  title: z.string().trim().min(1).max(60),
  desc: z.string().trim().min(1).max(240),
  titleEn: z.string().trim().max(60).optional().or(z.literal("")),
  descEn: z.string().trim().max(240).optional().or(z.literal("")),
});

const howToOrderItemSchema = z.object({
  title: z.string().trim().min(1).max(60),
  desc: z.string().trim().min(1).max(240),
  titleEn: z.string().trim().max(60).optional().or(z.literal("")),
  descEn: z.string().trim().max(240).optional().or(z.literal("")),
});

const testimonialItemSchema = z.object({
  imageUrl: z
    .string()
    .trim()
    .min(1, "Screenshot image is required")
    .max(500)
    .refine(
      (val) => val.startsWith("/") || /^https?:\/\//i.test(val),
      "Invalid screenshot URL"
    ),
  postedAt: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid post date (YYYY-MM-DD)"),
});

const whatsappSchema = z.object({
  url: z
    .string()
    .trim()
    .url("Invalid URL")
    .optional()
    .or(z.literal("")),
  floatingEnabled: z.coerce.boolean(),
});

const footerSchema = z.object({
  tagline: z.string().trim().max(200).optional().or(z.literal("")),
  taglineEn: z.string().trim().max(200).optional().or(z.literal("")),
  copyright: z.string().trim().max(120).optional().or(z.literal("")),
  copyrightEn: z.string().trim().max(120).optional().or(z.literal("")),
});

const homepageConfigSchema = z.object({
  latestCount: z.coerce.number().int().min(0).max(6).default(2),
  terlarisCount: z.coerce.number().int().min(0).max(6).default(2),
  bestSellerCount: z.coerce.number().int().min(0).max(6).default(2),
});

export const updateOrderPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .trim()
      .min(6, "Minimum 6 characters")
      .max(100, "Maximum 100 characters"),
    confirmPassword: z.string().trim(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Password confirmation does not match",
    path: ["confirmPassword"],
  });

export const storeInfoFormSchema = storeInfoSchema;
export const heroFormSchema = heroSchema;
export const whyChooseFormSchema = z.object({
  items: z.array(whyChooseItemSchema).min(1).max(6),
});
export const howToOrderFormSchema = z.object({
  items: z.array(howToOrderItemSchema).min(1).max(6),
});
export const testimonialsFormSchema = z.object({
  items: z.array(testimonialItemSchema).max(12),
});
export const whatsappFormSchema = whatsappSchema;
export const footerFormSchema = footerSchema;
export const homepageConfigFormSchema = homepageConfigSchema;

export type StoreInfoInput = z.infer<typeof storeInfoSchema>;
export type HeroInput = z.infer<typeof heroSchema>;
export type WhyChooseInput = z.infer<typeof whyChooseItemSchema>;
export type HowToOrderInput = z.infer<typeof howToOrderItemSchema>;
export type TestimonialInput = z.infer<typeof testimonialItemSchema>;
export type WhatsappInput = z.infer<typeof whatsappSchema>;
export type FooterInput = z.infer<typeof footerSchema>;
export type HomepageConfigInput = z.infer<typeof homepageConfigSchema>;