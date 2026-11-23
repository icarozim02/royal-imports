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

const batch = ["yara", "yara-moi", "asad-bourbon", "khamrah", "eclaire", "hawas-kobra"];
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

it("unconfirmed 25 ml artwork remains outside the storefront", () => {
  const small = seed.products.filter(p => p.line === "brand_25" || p.line === "arabic_25");
  expect(small).toHaveLength(12);
  expect(small.every(p => p.image_path === null)).toBe(true);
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
