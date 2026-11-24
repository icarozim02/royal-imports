import { formatPrice } from "./format";
import { displayName } from "./catalog/select";
import type { Line, Product, Settings } from "./catalog/types";
import { PERFUME_COLLECTIONS } from "./catalog/collections";

export const lineLabel = (line: Line): string =>
  PERFUME_COLLECTIONS.find(collection => collection.line === line)?.name ?? (line === "scooter" ? "Scooter" : "Kit");

export function installmentsFor(p: Product, s: Settings): number {
  return p.installments ?? s.installments_default[p.line];
}

export function whatsappHref(p: Product | null, s: Settings): string {
  let msg = "Olá! Vi o site da Royal e quero tirar uma dúvida.";
  if (p) {
    const detail = p.size_ml != null ? `${lineLabel(p.line)}, ${p.size_ml} ml` : lineLabel(p.line);
    const price = p.price_cents != null ? ` por ${formatPrice(p.price_cents)}` : "";
    msg = `Olá! Vi no site o *${displayName(p)}* (${detail})${price}. Ainda tem?`;
  }
  return `https://wa.me/${s.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
}
