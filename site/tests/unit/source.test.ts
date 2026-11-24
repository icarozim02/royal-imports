import { describe, it, expect, afterEach } from "vitest";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { catalogMode, getCatalog } from "../../lib/catalog/source";
import { visibleProducts } from "../../lib/catalog/select";

const saved = { ...process.env };
afterEach(() => {
  process.env = { ...saved };
});

describe("catalogMode", () => {
  it("seed sem as duas variaveis", () => {
    expect(catalogMode({})).toBe("seed");
    expect(catalogMode({ NEXT_PUBLIC_SUPABASE_URL: "https://x.supabase.co" })).toBe("seed");
    expect(catalogMode({ NEXT_PUBLIC_SUPABASE_ANON_KEY: "k" })).toBe("seed");
    expect(catalogMode({ NEXT_PUBLIC_SUPABASE_URL: "", NEXT_PUBLIC_SUPABASE_ANON_KEY: "" })).toBe("seed");
  });
  it("supabase com as duas", () => {
    expect(
      catalogMode({ NEXT_PUBLIC_SUPABASE_URL: "https://x.supabase.co", NEXT_PUBLIC_SUPABASE_ANON_KEY: "k" }),
    ).toBe("supabase");
  });
});

describe("getCatalog (seed)", () => {
  it("retorna o seed validado, filtragem fica no visibleProducts", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    delete process.env.SEED_PATH;
    const { products, settings } = await getCatalog();
    expect(products.length).toBe(122);
    expect(settings.whatsapp).toBeTruthy();
    expect(visibleProducts(products).every((p) => p.status !== "oculto")).toBe(true);
  });

  it("SEED_PATH aponta para outro arquivo", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    const dir = mkdtempSync(join(tmpdir(), "seed-"));
    const file = join(dir, "s.json");
    const base = (await import("../../data/seed.json")).default;
    writeFileSync(file, JSON.stringify({ ...base, products: base.products.slice(0, 2) }));
    process.env.SEED_PATH = relative(process.cwd(), file);
    expect((await getCatalog()).products).toHaveLength(2);
  });

  it("seed invalido lanca erro claro", async () => {
    const dir = mkdtempSync(join(tmpdir(), "seed-"));
    const file = join(dir, "bad.json");
    writeFileSync(file, JSON.stringify({ products: [{ id: 1 }] }));
    process.env.SEED_PATH = relative(process.cwd(), file);
    await expect(getCatalog()).rejects.toThrow(/seed invalido/i);
  });
});
