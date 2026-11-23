import { readFile } from "node:fs/promises";
import path from "node:path";
import { productSchema, seedSchema, settingsSchema } from "./schema";
import type { Product, Settings } from "./types";

export type Catalog = { products: Product[]; settings: Settings };

export function catalogMode(env: Record<string, string | undefined>): "seed" | "supabase" {
  return env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "supabase" : "seed";
}

async function fromSeed(): Promise<Catalog> {
  const file = path.resolve(process.cwd(), process.env.SEED_PATH || "data/seed.json");
  const parsed = seedSchema.safeParse(JSON.parse(await readFile(file, "utf8")));
  if (!parsed.success) {
    throw new Error(`Seed invalido (${file}): ${parsed.error.message}`);
  }
  return parsed.data;
}

async function fromSupabase(): Promise<Catalog> {
  const { createSupabaseServerClient } = await import("../supabase/server");
  const supabase = await createSupabaseServerClient();
  const [prods, sett] = await Promise.all([
    supabase.from("products").select("*").neq("status", "oculto").order("sort"),
    supabase.from("settings").select("*").limit(1).single(),
  ]);
  if (prods.error) throw new Error(`Supabase products: ${prods.error.message}`);
  if (sett.error) throw new Error(`Supabase settings: ${sett.error.message}`);
  return {
    products: productSchema.array().parse(prods.data),
    settings: settingsSchema.parse(sett.data),
  };
}

export async function getCatalog(): Promise<Catalog> {
  return catalogMode(process.env) === "supabase" ? fromSupabase() : fromSeed();
}
