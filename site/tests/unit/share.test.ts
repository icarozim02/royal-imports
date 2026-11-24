import { describe, expect, it } from "vitest";
import { findShareable, productSharePath, shareDescription, shareSubtitle, shareTitle } from "../../lib/catalog/share";
import type { Product } from "../../lib/catalog/types";

const mk = (o: Partial<Product>): Product => ({
  id: "x", line: "arabe_100", name: "Yara", code: null, family: null, brand: "Lattafa", gender: "feminino",
  size_ml: 100, price_cents: 25900, old_price_cents: null, installments: null, accords: [], notes_top: [],
  notes_heart: [], notes_base: [], specs: null, image_path: null, status: "ativo", featured: false, sort: 0, ...o,
});

describe("link próprio por perfume", () => {
  it("monta /p/<id> com o id codificado", () => {
    expect(productSharePath("yara")).toBe("/p/yara");
    expect(productSharePath("a b/ç")).toBe("/p/a%20b%2F%C3%A7");
  });

  it("só aceita perfume visível", () => {
    const ps = [mk({ id: "a" }), mk({ id: "o", status: "oculto" }), mk({ id: "s", line: "scooter" }), mk({ id: "e", status: "esgotado" })];
    expect(findShareable(ps, "a")?.id).toBe("a");
    expect(findShareable(ps, "e")?.id).toBe("e");
    expect(findShareable(ps, "o")).toBeNull();
    expect(findShareable(ps, "s")).toBeNull();
    expect(findShareable(ps, "nada")).toBeNull();
  });

  it("descreve sem preço e sem grife na Brand Collection", () => {
    const yara = mk({});
    expect(shareTitle(yara)).toBe("Yara | Royal Imports");
    expect(shareSubtitle(yara)).toBe("Lattafa · Perfume árabe · 100 ml");
    expect(shareDescription(yara)).not.toMatch(/R\$|259/);

    const brand = mk({ line: "brand_25", code: "329", name: "Chanel", brand: "Chanel", size_ml: 25 });
    const text = `${shareTitle(brand)} ${shareSubtitle(brand)} ${shareDescription(brand)}`;
    expect(text).toContain("Brand Nº 329");
    expect(text).not.toMatch(/chanel/i);
  });
});
