import { z } from "zod";
import type { Product, Settings } from "./types";

const line = z.enum(["arabe_100", "arabic_25", "brand_25", "scooter", "kit"]);

export const productSchema: z.ZodType<Product> = z.object({
  id: z.string(),
  line,
  name: z.string(),
  code: z.string().nullable(),
  family: z.string().nullable(),
  brand: z.string().nullable(),
  gender: z.enum(["feminino", "masculino", "unissex"]).nullable(),
  size_ml: z.number().nullable(),
  price_cents: z.number().int().nonnegative().nullable(),
  old_price_cents: z.number().int().nonnegative().nullable(),
  // Mesmo limite do banco (1 a 24); vazio usa o padrão da linha.
  installments: z.number().int().min(1).max(24).nullable(),
  accords: z.array(z.string()),
  notes_top: z.array(z.string()),
  notes_heart: z.array(z.string()),
  notes_base: z.array(z.string()),
  specs: z
    .object({
      speed_kmh: z.number().optional(),
      range_km: z.number().optional(),
      power_w: z.number().optional(),
      needs_cnh: z.boolean().optional(),
    })
    .nullable(),
  image_path: z.string().nullable(),
  status: z.enum(["ativo", "esgotado", "oculto"]),
  featured: z.boolean(),
  sort: z.number().nonnegative(),
});

export const settingsSchema: z.ZodType<Settings> = z.object({
  whatsapp: z.string(),
  address: z.string().nullable(),
  hours: z.string().nullable(),
  hero_title: z.string().nullable(),
  hero_text: z.string().nullable(),
  notice: z.string().nullable(),
  faq: z.array(z.object({ q: z.string(), a: z.string() })),
  installments_default: z.record(line, z.number().int()),
});

export const seedSchema = z.object({
  products: z.array(productSchema),
  settings: settingsSchema,
});
