import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { planPrune } from "../../scripts/prune-public.mjs";

function site(files: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), "prune-"));
  for (const [rel, body] of Object.entries(files)) {
    mkdirSync(join(dir, rel, ".."), { recursive: true });
    writeFileSync(join(dir, rel), body);
  }
  return dir;
}

const seed = (paths: (string | null)[]) =>
  JSON.stringify({ products: paths.map((image_path, i) => ({ id: `p${i}`, image_path })) });

describe("planPrune", () => {
  it("remove só o que nenhum dado ou código do site usa", () => {
    const dir = site({
      "data/seed.json": seed(["/catalog/usada.webp", null]),
      "data/product-galleries.json": JSON.stringify({ p0: [{ src: "/brand/products/caixa.webp", label: "Caixa" }] }),
      "components/A.tsx": `<Image src="/brand/royal-crest.svg" />`,
      "app/og.tsx": `publicFile("brand/fundo.webp")`,
      "public/catalog/usada.webp": "x",
      "public/catalog/brand-329.webp": "x",
      "public/brand/products/caixa.webp": "x",
      "public/brand/royal-crest.svg": "x",
      "public/brand/fundo.webp": "x",
      "public/brand/manifest.json": "{}",
      "public/brand/prompt-editorial.txt": "x",
    });
    const plan = planPrune(dir);
    expect(plan.missing).toEqual([]);
    expect(plan.remove.sort()).toEqual(["/brand/manifest.json", "/brand/prompt-editorial.txt", "/catalog/brand-329.webp"]);
  });

  it("acusa foto referenciada que não existe (o build deve parar)", () => {
    const dir = site({
      "data/seed.json": seed(["/brand/products/sumiu.webp"]),
      "data/product-galleries.json": "{}",
      "public/brand/royal-crest.svg": "x",
    });
    expect(planPrune(dir).missing).toEqual(["/brand/products/sumiu.webp"]);
  });
});

describe("site real", () => {
  it("toda foto usada pelo catálogo existe em public", () => {
    expect(planPrune(join(__dirname, "../..")).missing).toEqual([]);
  });
});
