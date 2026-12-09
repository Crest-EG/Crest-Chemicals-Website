import { z } from "zod";

export const bilingualSchema = z.object({
  ar: z.string().min(1),
  en: z.string().min(1),
});

export const productSchema = z.object({
  id: z.string().regex(/^\d{3}$/),
  order: z.number().int().positive(),
  category: z.enum([
    "pesticides",
    "growth-regulators",
    "fertilizers",
    "salinity-treatments",
  ]),
  subtype: z
    .enum([
      "nematicides",
      "fungicides",
      "insecticides",
      "acaricides",
      "herbicides",
    ])
    .optional(),
  name: bilingualSchema,
  typeLabel: bilingualSchema.optional(),
  summary: bilingualSchema.optional(),
  composition: z
    .array(z.object({ ingredient: bilingualSchema, amount: z.string() }))
    .optional(),
  formulation: z.string().optional(),
  properties: bilingualSchema.optional(),
  modeOfAction: bilingualSchema.optional(),
  advantages: z.array(bilingualSchema).optional(),
  mixingCompatibility: bilingualSchema.optional(),
  usageMinistry: z
    .array(
      z.object({
        crop: bilingualSchema,
        target: bilingualSchema,
        rate: bilingualSchema,
        phi: bilingualSchema.optional(),
      }),
    )
    .optional(),
  usageGlobal: z
    .array(
      z.object({
        crop: bilingualSchema,
        target: bilingualSchema,
        rate: bilingualSchema,
        phi: bilingualSchema.optional(),
      }),
    )
    .optional(),
  variants: z.array(z.object({ size: z.string() })).optional(),
  origin: bilingualSchema.optional(),
  technicalSheetUrl: z.string().url().optional(),
  pack: z.enum(["bottle", "jug", "bag", "box", "sachet"]).optional(),
  featured: z.boolean().optional(),
  seo: z
    .object({
      title: bilingualSchema.optional(),
      description: bilingualSchema.optional(),
    })
    .optional(),
});

export type Bilingual = z.infer<typeof bilingualSchema>;
export type Product = z.infer<typeof productSchema>;
export type Category =
  | "pesticides"
  | "growth-regulators"
  | "fertilizers"
  | "salinity-treatments";
export type PesticideSubtype =
  | "nematicides"
  | "fungicides"
  | "insecticides"
  | "acaricides"
  | "herbicides";
