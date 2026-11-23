// Limpa public/ no build de publicação. O repositório guarda o acervo inteiro
// (recortes do PDF, artes 25 ml em quarentena, manifesto de origem, prompts),
// mas só vai para o ar o que o catálogo e o código usam.
//
// Roda de verdade só com VERCEL=1 ou PRUNE_PUBLIC=1; local é no-op, para não
// apagar o acervo da máquina. Se faltar alguma foto usada, o build para.
import { existsSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const SCOPES = ["brand", "catalog"];
const CODE_DIRS = ["app", "components", "lib"];

function walk(dir, keep) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p, keep) : keep(name) ? [p] : [];
  });
}

const readJson = (file, fallback) => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : fallback);

export function planPrune(siteDir) {
  const used = new Set();
  const add = (p) => p && used.add(p.startsWith("/") ? p : `/${p}`);

  for (const p of readJson(join(siteDir, "data/seed.json"), { products: [] }).products) add(p.image_path);
  for (const photos of Object.values(readJson(join(siteDir, "data/product-galleries.json"), {})))
    for (const photo of photos) add(photo.src);
  for (const dir of CODE_DIRS)
    for (const file of walk(join(siteDir, dir), (n) => /\.(tsx?|css)$/.test(n)))
      for (const m of readFileSync(file, "utf8").matchAll(/["'`(]\/?((?:brand|catalog)\/[^"'`)\s]+)/g)) add(m[1]);

  const pub = join(siteDir, "public");
  const present = SCOPES.flatMap((s) => walk(join(pub, s), () => true)).map((f) => `/${relative(pub, f).split(sep).join("/")}`);
  return {
    remove: present.filter((f) => !used.has(f)),
    missing: [...used].filter((f) => !present.includes(f)),
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const siteDir = join(fileURLToPath(import.meta.url), "..", "..");
  const active = process.env.VERCEL === "1" || process.env.PRUNE_PUBLIC === "1";
  if (!active) {
    console.log("prune-public: ignorado fora da publicação (VERCEL/PRUNE_PUBLIC não definidos).");
  } else if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    // Com banco, as fotos podem vir de lá; não dá para saber pelo seed o que é usado.
    console.log("prune-public: Supabase configurado, limpeza por seed desativada.");
  } else {
    const { remove, missing } = planPrune(siteDir);
    if (missing.length) {
      console.error(`prune-public: fotos usadas que não existem em public/:\n${missing.join("\n")}`);
      process.exit(1);
    }
    for (const f of remove) rmSync(join(siteDir, "public", f));
    console.log(`prune-public: ${remove.length} arquivo(s) fora do ar.`);
  }
}
