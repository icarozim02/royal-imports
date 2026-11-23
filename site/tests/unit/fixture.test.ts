import { describe, expect, it } from "vitest";
import { seedSchema } from "../../lib/catalog/schema";
import fixture from "../fixtures/seed.e2e.json";
import { forbiddenRegex } from "../fixtures/forbidden-names";

describe("seed de e2e", () => {
  it("passa no seedSchema e cobre os casos da vitrine", () => {
    const { products } = seedSchema.parse(fixture);
    expect(products.some((p) => !p.image_path && !p.notes_top.length && !p.notes_heart.length && !p.notes_base.length)).toBe(true);
    expect(products.some((p) => p.status === "esgotado" && p.line === "brand_25" && p.gender === "feminino")).toBe(true);
    expect(products.some((p) => p.old_price_cents != null)).toBe(true);
    expect(products.some((p) => p.name.length > 40)).toBe(true);
    expect(products.some((p) => p.line === "scooter")).toBe(false);
  });

  it("não tem nome de grife", () => {
    expect(JSON.stringify(fixture)).not.toMatch(forbiddenRegex());
  });
});
