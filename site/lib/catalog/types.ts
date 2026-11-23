export type Line = "arabe_100" | "arabic_25" | "brand_25" | "scooter" | "kit";
export type Status = "ativo" | "esgotado" | "oculto";
export type Gender = "feminino" | "masculino" | "unissex";

export interface Product {
  id: string;
  line: Line;
  name: string;
  code: string | null;
  family: string | null;
  brand: string | null;
  gender: Gender | null;
  size_ml: number | null;
  price_cents: number | null;
  old_price_cents: number | null;
  installments: number | null;
  accords: string[];
  notes_top: string[];
  notes_heart: string[];
  notes_base: string[];
  specs: { speed_kmh?: number; range_km?: number; power_w?: number; needs_cnh?: boolean } | null;
  image_path: string | null;
  status: Status;
  featured: boolean;
  sort: number;
}

export interface Settings {
  whatsapp: string;
  address: string | null;
  hours: string | null;
  hero_title: string | null;
  hero_text: string | null;
  notice: string | null;
  faq: { q: string; a: string }[];
  installments_default: Record<Line, number>;
}
