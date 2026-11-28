import { describe, expect, it } from "vitest";
import { confirmWhatsappChange, parseList, readProduct, readSettings, slugify } from "../../lib/admin/input";

const form = (o: Record<string, string | string[]>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) for (const x of [v].flat()) f.append(k, x);
  return f;
};
const base = { line: "arabe_100", status: "ativo", name: "Yara", brand: "Lattafa", price: "259,90", size_ml: "100" };

describe("produto do painel", () => {
  it("lê preço brasileiro, listas e cria o endereço pelo nome", () => {
    const r = readProduct(form({ ...base, accords: "Doce, Baunilha\nAtalcado", name: "Ameerat Al Arab" }));
    expect(r.ok && r.value).toMatchObject({ id: "ameerat-al-arab", price_cents: 25990, size_ml: 100, accords: ["Doce", "Baunilha", "Atalcado"], installments: null });
  });

  it("mantém o id de um produto existente mesmo se o nome mudar", () => {
    const r = readProduct(form({ ...base, name: "Outro nome" }), "yara");
    expect(r.ok && r.value.id).toBe("yara");
  });

  it("recusa preço inválido, preço antigo menor e parcelas fora de 1 a 24", () => {
    expect(readProduct(form({ ...base, price: "abc" }))).toEqual({ ok: false, error: "Preço inválido." });
    expect(readProduct(form({ ...base, old_price: "200,00" })).ok).toBe(false);
    expect(readProduct(form({ ...base, installments: "0" })).ok).toBe(false);
    expect(readProduct(form({ ...base, installments: "25" })).ok).toBe(false);
    expect(readProduct(form({ ...base, installments: "6" })).ok).toBe(true);
  });

  it("Brand Collection: código obrigatório, nome sem grife e marca apagada", () => {
    expect(readProduct(form({ ...base, line: "brand_25", code: "" })).ok).toBe(false);
    const r = readProduct(form({ ...base, line: "brand_25", code: "329", name: "Chanel Bleu", brand: "Chanel" }));
    expect(r.ok && r.value).toMatchObject({ id: "brand-329", name: "Brand Collection Nº 329", brand: null });
  });

  it("slug e listas", () => {
    expect(slugify("Club De Nuit Intense Man!")).toBe("club-de-nuit-intense-man");
    expect(slugify("Âmbar & Oud")).toBe("ambar-oud");
    expect(parseList(" , a;b ,, ")).toEqual(["a", "b"]);
  });
});

describe("configurações do painel", () => {
  const ok = { whatsapp: "+55 (61) 99166-2978", inst_arabe_100: "5", inst_arabic_25: "2", inst_brand_25: "2", inst_scooter: "10", inst_kit: "1" };
  it("normaliza o WhatsApp e lê o FAQ ignorando linhas vazias", () => {
    const r = readSettings(form({ ...ok, notice: "  ", faq_q: ["Entregam?", ""], faq_a: ["Sim.", ""] }));
    expect(r.ok && r.value).toMatchObject({ whatsapp: "5561991662978", notice: null, faq: [{ q: "Entregam?", a: "Sim." }] });
  });
  it("recusa WhatsApp curto, parcela fora da faixa e FAQ pela metade", () => {
    expect(readSettings(form({ ...ok, whatsapp: "61 9916-2978" })).ok).toBe(false);
    expect(readSettings(form({ ...ok, inst_kit: "0" })).ok).toBe(false);
    expect(readSettings(form({ ...ok, faq_q: "Entregam?", faq_a: "" })).ok).toBe(false);
  });
  it("exige repetição do novo WhatsApp, mas não ao manter o número atual", () => {
    expect(confirmWhatsappChange("5561991662978", "5561991662978", "")).toBe(true);
    expect(confirmWhatsappChange("5561991662978", "5561991662979", "")).toBe(false);
    expect(confirmWhatsappChange("5561991662978", "5561991662979", "55 61 99166-2979")).toBe(true);
    expect(confirmWhatsappChange("5561991662978", "5561991662979", "5561991662978")).toBe(false);
  });
});

import { targetSize } from "../../lib/admin/photo";
describe("redução da foto", () => {
  it("limita o maior lado a 1600 px sem ampliar", () => {
    expect(targetSize(4032, 3024)).toEqual({ w: 1600, h: 1200 });
    expect(targetSize(3024, 4032)).toEqual({ w: 1200, h: 1600 });
    expect(targetSize(800, 600)).toEqual({ w: 800, h: 600 });
  });
});
