import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { unstable_cache } from "next/cache";
import defaultSeed from "../../data/seed.json";
import { productSchema, seedSchema, settingsSchema } from "./schema";
import type { Product, Settings } from "./types";

export type Catalog = { products: Product[]; settings: Settings };

export function catalogMode(env: Record<string, string | undefined>): "seed" | "supabase" {
  return env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "supabase" : "seed";
}

async function fromSeed(): Promise<Catalog> {
  const custom = process.env.SEED_PATH;
  // SEED_PATH só serve a testes/dev; o ignore evita que o build rastreie o projeto inteiro.
  const file = custom ? path.resolve(/*turbopackIgnore: true*/ process.cwd(), custom) : "data/seed.json";
  const raw = custom ? JSON.parse(await readFile(file, "utf8")) : defaultSeed;
  const parsed = seedSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(`Seed invalido (${file}): ${parsed.error.message}`);
  }
  return parsed.data;
}

async function fromSupabase(): Promise<Catalog> {
  const { createSupabasePublicClient } = await import("../supabase/public");
  const supabase = createSupabasePublicClient();
  const [prods, sett] = await Promise.all([
    supabase.from("products").select("id,line,name,code,family,brand,gender,size_ml,price_cents,old_price_cents,installments,accords,notes_top,notes_heart,notes_base,specs,image_path,status,featured,sort").neq("status", "oculto").order("sort").limit(500),
    supabase.from("settings").select("whatsapp,address,hours,hero_title,hero_text,notice,faq,installments_default").limit(1).maybeSingle(),
  ]);
  if (prods.error) throw new Error(`Supabase products: ${prods.error.message}`);
  if (sett.error) throw new Error(`Supabase settings: ${sett.error.message}`);
  if (!sett.data) throw new Error("Settings ausente");
  return {
    products: productSchema.array().parse(prods.data),
    settings: settingsSchema.parse(sett.data),
  };
}

/** Tag do catálogo no cache do Next; o painel chama updateTag(CATALOG_TAG) ao salvar. */
export const CATALOG_TAG = "catalog";

// Cada visita não vira consulta ao banco: o catálogo fica no cache do Next até o painel
// salvar (updateTag) ou passar 1 h. Se o Supabase cair na revalidação, segue a última cópia.
// Sem cópia nenhuma o erro sobe para app/error.tsx (WhatsApp): o seed não serve de reserva
// porque teria preço antigo.
const cachedSupabase = unstable_cache(fromSupabase, ["catalog-v1"], { tags: [CATALOG_TAG], revalidate: 3600 });

export async function getCatalog(): Promise<Catalog> {
  return catalogMode(process.env) === "supabase" ? cachedSupabase() : fromSeed();
}
