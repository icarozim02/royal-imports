import { describe, expect, it } from "vitest";
import type { Product, Settings, Line } from "../../lib/catalog/types";
import { formatPrice, parsePrice } from "../../lib/format";
import { installmentsFor, mobilitySearchHref, whatsappHref } from "../../lib/whatsapp";
import { displayName, heroMode, visibleProducts } from "../../lib/catalog/select";
import { productSchema, settingsSchema, seedSchema } from "../../lib/catalog/schema";

const mk = (o: Partial<Product> = {}): Product => ({
  id: "p1", line: "arabe_100", name: "Yara", code: null, family: null, brand: null,
  gender: null, size_ml: 100, price_cents: 25990, old_price_cents: null, installments: null,
  accords: [], notes_top: [], notes_heart: [], notes_base: [], specs: null,
  image_path: null, status: "ativo", featured: false, sort: 0, ...o,
});
const settings: Settings = {
  whatsapp: "+55 (61) 99166-2978", address: null, hours: null, hero_title: null,
  hero_text: null, notice: null, faq: [],
  installments_default: { arabe_100: 5, arabic_25: 2, brand_25: 2, scooter: 10, kit: 3 } as Record<Line, number>,
};

describe("format", () => {
  it("formatPrice", () => {
    expect(formatPrice(25990)).toBe("R$ 259,90");
    expect(formatPrice(7990)).toBe("R$ 79,90");
    expect(formatPrice(129990)).toBe("R$ 1.299,90");
  });
  it("parsePrice", () => {
    expect(parsePrice("259,9")).toBe(25990);
    expect(parsePrice("1.299,90")).toBe(129990);
    expect(parsePrice("R$ 79,90")).toBe(7990);
    expect(parsePrice("79.90")).toBe(7990);
    expect(parsePrice("abc")).toBeNull();
    expect(parsePrice("1.299")).toBe(129900);
    expect(parsePrice("0,5")).toBe(50);
    expect(parsePrice("")).toBeNull();
    expect(parsePrice("-5")).toBeNull();
    expect(parsePrice("1.299,9")).toBe(129990);
    expect(parsePrice("1.5.0")).toBeNull();
  });
});

describe("installmentsFor", () => {
  it("override do produto, senão padrão da linha", () => {
    expect(installmentsFor(mk({ installments: 3 }), settings)).toBe(3);
    expect(installmentsFor(mk(), settings)).toBe(5);
    expect(installmentsFor(mk({ line: "brand_25" }), settings)).toBe(2);
  });
});

describe("whatsappHref", () => {
  const prefix = "https://wa.me/5561991662978?text=";
  it("mensagem do produto", () => {
    const h = whatsappHref(mk(), settings);
    expect(h.startsWith(prefix)).toBe(true);
    expect(decodeURIComponent(h.slice(prefix.length))).toBe(
      "Olá! Vi no site o *Yara* (Perfumes Árabes, 100 ml) por R$ 259,90. Ainda tem?",
    );
  });
  it("nome com caracteres especiais sobrevive", () => {
    const name = 'Rose & Oud "Gold" ✨';
    const h = whatsappHref(mk({ name }), settings);
    expect(decodeURIComponent(h.slice(prefix.length))).toContain(`*${name}*`);
  });
  it("sem produto, sem tamanho, sem preço", () => {
    expect(decodeURIComponent(whatsappHref(null, settings).slice(prefix.length))).toBe(
      "Olá! Vi o site da Royal e quero tirar uma dúvida.",
    );
    expect(
      decodeURIComponent(whatsappHref(mk({ size_ml: null, price_cents: null }), settings).slice(prefix.length)),
    ).toBe("Olá! Vi no site o *Yara* (Perfumes Árabes). Ainda tem?");
  });
  it("consulta de scooter não promete estoque nem usa mensagem de perfume", () => {
    const url = whatsappHref(mk({ line: "scooter", name: "Modelo urbano", size_ml: null, price_cents: null }), settings);
    expect(decodeURIComponent(url)).toContain("Modelo urbano");
    expect(decodeURIComponent(url)).toContain("disponibilidade, prazo e valor final");
    expect(decodeURIComponent(url)).not.toContain("Ainda tem?");
  });
  it("pedido livre identifica modelo ou link sem coletar dados no site", () => {
    const url = mobilitySearchHref(settings);
    expect(url).toMatch(/^https:\/\/wa\.me\/5561991662978\?text=/);
    expect(decodeURIComponent(url)).toContain("nome ou link do modelo");
    expect(decodeURIComponent(url)).toContain("minha cidade");
  });
  it("pedido por categoria identifica a linha de interesse", () => {
    const url = mobilitySearchHref(settings, "Ciclomotores");
    expect(decodeURIComponent(url)).toContain("Ciclomotores");
    expect(decodeURIComponent(url)).toContain("minha cidade");
  });
});

describe("displayName", () => {
  it("por linha", () => {
    expect(displayName(mk({ line: "brand_25", code: "005", name: "x" }))).toBe("Brand Nº 005");
    expect(displayName(mk({ line: "arabic_25", code: "A020", name: "Lattafa" }))).toBe("Lattafa Nº A020");
    expect(displayName(mk({ line: "arabic_25", code: null, name: "Lattafa" }))).toBe("Lattafa");
    expect(displayName(mk({ line: "arabic_25", code: "A020", name: "" }))).toBe("Nº A020");
    expect(displayName(mk({ line: "brand_25", code: null, name: "Chanel" }))).toBe("Brand Collection");
    expect(displayName(mk())).toBe("Yara");
  });
});

describe("visibleProducts", () => {
  const ps = [
    mk({ id: "a", sort: 3 }),
    mk({ id: "b", sort: 1, status: "oculto" }),
    mk({ id: "c", sort: 2, status: "esgotado" }),
    mk({ id: "d", sort: 0, line: "brand_25", gender: "feminino" }),
    mk({ id: "e", sort: 4, line: "brand_25", gender: "unissex" }),
    mk({ id: "f", sort: 5, line: "brand_25", gender: "masculino" }),
  ];
  it("exclui oculto, mantém esgotado, ordena", () => {
    expect(visibleProducts(ps).map((p) => p.id)).toEqual(["d", "c", "a", "e", "f"]);
  });
  it("filtra por linha e gênero (unissex em ambos)", () => {
    expect(visibleProducts(ps, { line: "brand_25", gender: "feminino" }).map((p) => p.id)).toEqual(["d", "e"]);
    expect(visibleProducts(ps, { gender: "masculino" }).map((p) => p.id)).toEqual(["e", "f"]);
  });
});

describe("heroMode", () => {
  it("scooter só com ativa", () => {
    expect(heroMode([mk()])).toBe("perfume");
    expect(heroMode([mk({ line: "scooter", status: "esgotado" })])).toBe("perfume");
    expect(heroMode([mk({ line: "scooter" })])).toBe("scooter");
  });
});

describe("schema", () => {
  it("valida produto e settings", () => {
    expect(productSchema.safeParse(mk()).success).toBe(true);
    expect(productSchema.safeParse({ ...mk(), line: "x" }).success).toBe(false);
    expect(settingsSchema.safeParse(settings).success).toBe(true);
    expect(seedSchema.safeParse({ products: [mk()], settings }).success).toBe(true);
  });
});
