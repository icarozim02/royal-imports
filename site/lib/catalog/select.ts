import type { Line, Product } from "./types";

export function displayName(p: Product): string {
  if (p.line === "brand_25") return p.code ? `Brand Nº ${p.code}` : "Brand Collection";
  if (p.line === "arabic_25") {
    if (p.name && p.code) return `${p.name} Nº ${p.code}`;
    if (p.code) return `Nº ${p.code}`;
    return p.name;
  }
  return p.name;
}

export function visibleProducts(
  ps: Product[],
  opts: { line?: Line; gender?: "feminino" | "masculino" } = {},
): Product[] {
  return ps
    .filter((p) => p.status !== "oculto")
    .filter((p) => !opts.line || p.line === opts.line)
    .filter((p) => !opts.gender || p.gender === opts.gender || p.gender === "unissex")
    .sort((a, b) => a.sort - b.sort);
}

export function heroMode(ps: Product[]): "scooter" | "perfume" {
  return ps.some((p) => p.line === "scooter" && p.status === "ativo") ? "scooter" : "perfume";
}
