import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { seedSchema } from "../../lib/catalog/schema";
import { forbiddenRegex } from "../fixtures/forbidden-names";

const raw = readFileSync(join(__dirname, "../../data/seed.json"), "utf-8");
const FORBIDDEN = forbiddenRegex();

describe("seed.json", () => {
  it("valida contra o schema", () => {
    const parsed = seedSchema.parse(JSON.parse(raw));
    expect(parsed.products.length).toBeGreaterThan(0);
  });
  it("nao contem nomes de grife", () => {
    expect(raw).not.toMatch(FORBIDDEN);
  });
  it("a regex proibida pega nomes e respeita limite de palavra", () => {
    expect(FORBIDDEN.test("Black Opium")).toBe(true);
    expect(FORBIDDEN.test("x 212 VIP")).toBe(true);
    expect(FORBIDDEN.test("Angelica")).toBe(false);
  });
  it("brand_25 e arabic_25 tem codigo; sem codigo fica oculto", () => {
    const { products } = seedSchema.parse(JSON.parse(raw));
    for (const p of products.filter((x) => x.line === "brand_25" || x.line === "arabic_25")) {
      if (!p.code) expect(p.status).toBe("oculto");
    }
  });
  it("ids unicos e imagens locais existem em catalog ou brand", () => {
    const { products } = seedSchema.parse(JSON.parse(raw));
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    for (const p of products) if (p.image_path) {
      expect(p.image_path).toMatch(/^\/(catalog|brand)\/(products\/)?[a-z0-9-]+\.webp$/);
      expect(existsSync(join(__dirname, "../../public", p.image_path))).toBe(true);
    }
  });
});
