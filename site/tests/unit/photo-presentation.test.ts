import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import sharp from "sharp";
import seed from "../../data/seed.json";
// Lido em tempo de teste, não importado: o build de publicação tira o manifesto de
// public/ (scripts/prune-public.mjs) e um import quebraria a checagem de tipos.
const manifest: { file: string; sha256?: string; source_file?: string; width?: number; height?: number }[] = JSON.parse(
  readFileSync(join(__dirname, "../../public/brand/manifest.json"), "utf8"),
);
import { canEnlargePhoto } from "../../lib/images/presentation";

// yara-moi, khamrah e eclaire saíram daqui no lote 4 (foto oficial do fabricante).
const batch = ["yara", "asad-bourbon", "hawas-kobra"];
const officialBatches = [
  "club-de-nuit-woman", "club-de-nuit-imperiale", "club-de-nuit-maleka", "club-de-nuit-intense-man",
  "club-de-nuit-urban-elixir", "club-de-nuit-untold", "infinity-gold", "raneen", "turathi-blue", "yara-moi", "eclaire", "khamrah", "asad", "asad-elixir", "fakhar-platin", "maahir-legacy", "art-of-nature-ii",
  "yum-yum", "historic-olmeda",
];
const MANUFACTURERS = ["armaf.uk", "www.lattafa-usa.com", "br.afnan.com", "afnan.com", "alwataniah.com"];

it("lotes 3 e 4 usam a foto oficial do fabricante, registrada e íntegra", async () => {
  for (const id of officialBatches) {
    const product = seed.products.find(p => p.id === id)!;
    expect(product.image_path, id).toBe(`/brand/products/${id}-official-v1.webp`);
    const record = manifest.find(m => m.file === product.image_path!.slice(7)) as
      ({ sha256?: string; source?: string; width?: number; height?: number } | undefined);
    expect(record, id).toBeDefined();
    expect(MANUFACTURERS, id).toContain(new URL(record!.source!).host);
    const buffer = readFileSync(join(process.cwd(), "public", product.image_path!));
    expect(createHash("sha256").update(buffer).digest("hex"), id).toBe(record!.sha256);
    const meta = await sharp(buffer).metadata();
    expect([meta.width, meta.height], id).toEqual([record!.width, record!.height]);
    expect(Math.max(meta.width!, meta.height!), id).toBeLessThanOrEqual(1600);
  }
});
const secondBatch = ["fakhar-rose", "victoria", "angham", "tharwah-gold", "fakhar-black", "his-confession", "the-kingdom", "attar-we-sal", "vulcan-feu", "tiara", "bad-femme"];

it("first studio batch preserves source bytes and native dimensions", async () => {
  for (const id of batch) {
    const product = seed.products.find(p => p.id === id)!;
    expect(product.image_path).toBe(`/brand/products/${id}-studio-v1.webp`);
    const record = manifest.find(m => m.file === product.image_path!.slice(7))!;
    expect(record).toBeDefined();
    const buffer = readFileSync(join(process.cwd(), "public", product.image_path!));
    const hash = createHash("sha256").update(buffer).digest("hex");
    expect(hash).toBe(record.sha256);
    expect(hash).toBe((record as { source_sha256?: string }).source_sha256);
    expect(buffer.equals(readFileSync(join(process.cwd(), "public", record.source_file!)))).toBe(true);
    const meta = await sharp(buffer).metadata();
    expect([meta.width, meta.height]).toEqual([record.width, record.height]);
  }
});

it("only sources with reviewed native resolution offer enlargement", () => {
  expect(canEnlargePhoto("/brand/products/eclaire-studio-v1.webp")).toBe(true);
  expect(canEnlargePhoto("/brand/products/yara-studio-v1.webp")).toBe(true);
  expect(canEnlargePhoto("/catalog/attar-we-sal.webp")).toBe(false);
  expect(canEnlargePhoto("/brand/king-not-reviewed.webp")).toBe(false);
});

// Grades Brand/Arabic do PDF (23/11): toda unidade tem foto de loja registrada com origem,
// prova da identificação (número no frasco/caixa ou inspiração declarada) e hash.
it("25 ml items use registered store photos, never the old catalog artwork", () => {
  const small = seed.products.filter(p => p.line === "brand_25" || p.line === "arabic_25");
  expect(small.length).toBeGreaterThanOrEqual(79);
  for (const p of small) {
    expect(p.image_path, p.id).toMatch(/^\/brand\/products\/(brand|arabic)-[a-z0-9-]+-v1(-frasco)?\.webp$/);
    const record = manifest.find(m => m.file === p.image_path!.slice(7));
    expect(record, p.id).toMatchObject({ product_reference: p.id, sha256: expect.any(String), identification: expect.any(String) });
  }
});

it("second studio batch preserves decoded source pixels and native dimensions", async () => {
  for (const id of secondBatch) {
    const product = seed.products.find(p => p.id === id)!;
    expect(product.image_path).toBe(`/brand/products/${id}-studio-v1.webp`);
    const record = manifest.find(m => m.file === product.image_path!.slice(7))!;
    const bytes = readFileSync(join(process.cwd(), "public", product.image_path!));
    const pixels = await sharp(bytes).ensureAlpha().raw().toBuffer();
    const pixelHash = createHash("sha256").update(pixels).digest("hex");
    expect(pixelHash).toBe((record as { source_pixel_sha256?: string }).source_pixel_sha256);
    const meta = await sharp(bytes).metadata();
    expect([meta.width, meta.height]).toEqual([record.width, record.height]);
  }
});

// Fotos fracas trocadas por estúdio da distribuidora/loja Brand Collection (24/11):
// registradas com origem e hash, frasco como foto principal.
it("fotos de estúdio da loja estão registradas e íntegras", () => {
  const store = seed.products.filter(p => p.image_path?.includes("-loja-v1"));
  expect(store.length).toBeGreaterThanOrEqual(19);
  for (const p of store) {
    const record = manifest.find(m => m.file === p.image_path!.slice(7)) as ({ sha256?: string; source?: string } | undefined);
    expect(record?.source, p.id).toMatch(/brandcollectionatacado|perfumebrandcollection/);
    const buffer = readFileSync(join(process.cwd(), "public", p.image_path!));
    expect(createHash("sha256").update(buffer).digest("hex"), p.id).toBe(record!.sha256);
  }
});
