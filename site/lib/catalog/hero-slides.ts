import type { Product } from "./types";

/** Featured first, then catalogue ranking. Never mutates the catalogue or repeats an ID. */
export function heroSlides(products: Product[]): Product[] {
 const seen = new Set<string>();
 return products.filter(p => p.status === "ativo" && p.image_path && ["arabe_100", "arabic_25", "brand_25"].includes(p.line))
  .sort((a,b) => Number(b.featured) - Number(a.featured) || a.sort - b.sort)
  .filter(p => { if (seen.has(p.id)) return false; seen.add(p.id); return true; }).slice(0,3);
}
