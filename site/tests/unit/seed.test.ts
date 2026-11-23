import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { seedSchema } from "../../lib/catalog/schema";

const raw = readFileSync(join(__dirname, "../../data/seed.json"), "utf-8");
const FORBIDDEN = /dior|chanel|invictus|valentino|burberry|212|good girl|scandal|le male|phantom|my self|d&g|la vie/i;

describe("seed.json", () => {
  it("valida contra o schema", () => {
    const parsed = seedSchema.parse(JSON.parse(raw));
    expect(parsed.products.length).toBeGreaterThan(0);
  });
  it("nao contem nomes de grife", () => {
    expect(raw).not.toMatch(FORBIDDEN);
  });
  it("brand_25 e arabic_25 tem codigo; sem codigo fica oculto", () => {
    const { products } = seedSchema.parse(JSON.parse(raw));
    for (const p of products.filter((x) => x.line === "brand_25" || x.line === "arabic_25")) {
      if (!p.code) expect(p.status).toBe("oculto");
    }
  });
  it("ids unicos e imagens apontam para /catalog", () => {
    const { products } = seedSchema.parse(JSON.parse(raw));
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    for (const p of products) if (p.image_path) expect(p.image_path).toBe(`/catalog/${p.id}.webp`);
  });
});
