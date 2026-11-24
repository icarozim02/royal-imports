import { displayName } from "./select";
import type { Line, Product } from "./types";

// Link próprio por perfume: o servidor vê /p/<id> (o #produto-<id> não chega a ele),
// então o WhatsApp mostra a prévia do frasco em vez da home.
const SHAREABLE: Partial<Record<Line, string>> = {
  arabe_100: "Perfume árabe",
  arabic_25: "Arabic Collection",
  brand_25: "Brand Collection",
};

export const productSharePath = (id: string) => `/p/${encodeURIComponent(id)}`;

/** Só perfume visível tem link próprio; scooter e oculto caem na home. */
export function findShareable(products: Product[], id: string): Product | null {
  return products.find((p) => p.id === id && p.status !== "oculto" && p.line in SHAREABLE) ?? null;
}

/** Sem preço: o WhatsApp guarda a prévia por semanas e preço velho seria informação falsa. */
export function shareSubtitle(p: Product): string {
  const brand = p.line === "brand_25" ? null : p.brand; // Brand Collection nunca mostra grife
  const size = p.size_ml ? `${p.size_ml} ml` : null;
  return [brand, SHAREABLE[p.line], size].filter(Boolean).join(" · ");
}

export function shareTitle(p: Product): string {
  return `${displayName(p)} | Royal Imports`;
}

export function shareDescription(p: Product): string {
  return `${displayName(p)}: ${shareSubtitle(p)}. Loja física em Planaltina-DF; veja as notas e peça pelo WhatsApp.`;
}
