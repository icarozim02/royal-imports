import { parsePrice } from "@/lib/format";
import type { Gender, Line, Status } from "@/lib/catalog/types";

// Leitura dos formulários do painel. Tudo que o Deyvid digita passa por aqui antes do banco,
// com mensagens que ele entende; o banco repete as regras (check constraints e RLS).

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const LINES: Line[] = ["arabe_100", "arabic_25", "brand_25", "scooter", "kit"];
const STATUSES: Status[] = ["ativo", "esgotado", "oculto"];
const GENDERS: Gender[] = ["feminino", "masculino", "unissex"];

export type ProductRow = {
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
  status: Status;
  featured: boolean;
  sort: number;
};

const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const optional = (f: FormData, k: string) => text(f, k) || null;

/** "Baunilha, Âmbar" ou uma por linha → ["Baunilha", "Âmbar"]. */
export function parseList(value: string): string[] {
  return value.split(/[,\n;]/).map((s) => s.trim()).filter(Boolean).slice(0, 12);
}

export function slugify(value: string): string {
  return value
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100);
}

function whole(value: string, min: number, max: number): number | null | undefined {
  if (!value) return null;
  if (!/^\d+$/.test(value)) return undefined;
  const n = Number(value);
  return n >= min && n <= max ? n : undefined;
}

export function readProduct(f: FormData, existingId?: string): Result<ProductRow> {
  const line = text(f, "line") as Line;
  if (!LINES.includes(line)) return { ok: false, error: "Escolha a linha do produto." };
  const status = text(f, "status") as Status;
  if (!STATUSES.includes(status)) return { ok: false, error: "Escolha a situação do produto." };
  const genderRaw = text(f, "gender");
  if (genderRaw && !GENDERS.includes(genderRaw as Gender)) return { ok: false, error: "Público inválido." };

  const code = optional(f, "code");
  let name = text(f, "name");
  if (line === "brand_25") {
    // Brand Collection nunca leva nome de grife: o nome sai do código.
    if (!code) return { ok: false, error: "Na Brand Collection o código é obrigatório." };
    name = `Brand Collection Nº ${code}`;
  }
  if (!name) return { ok: false, error: "Falta o nome." };
  if (name.length > 160) return { ok: false, error: "Nome longo demais (até 160 letras)." };

  const priceText = text(f, "price");
  const price = priceText ? parsePrice(priceText) : null;
  if (priceText && price == null) return { ok: false, error: "Preço inválido." };
  const oldText = text(f, "old_price");
  const old = oldText ? parsePrice(oldText) : null;
  if (oldText && old == null) return { ok: false, error: "Preço antigo inválido." };
  if (old != null && (price == null || old <= price)) {
    return { ok: false, error: "O preço antigo (riscado) tem de ser maior que o preço atual." };
  }

  const size = whole(text(f, "size_ml"), 1, 5000);
  if (size === undefined) return { ok: false, error: "Tamanho em ml inválido." };
  const installments = whole(text(f, "installments"), 1, 24);
  if (installments === undefined) return { ok: false, error: "Parcelas: de 1 a 24, ou deixe vazio para usar o padrão." };
  const sort = whole(text(f, "sort"), 0, 100000);
  if (sort === undefined) return { ok: false, error: "Ordem inválida." };

  const id = existingId ?? slugify(line === "brand_25" ? `brand-${code}` : name);
  if (!/^[a-z0-9][a-z0-9-]{0,99}$/.test(id)) return { ok: false, error: "Não consegui criar o endereço do produto a partir do nome." };

  return {
    ok: true,
    value: {
      id, line, name, code,
      family: optional(f, "family"),
      brand: line === "brand_25" ? null : optional(f, "brand"),
      gender: (genderRaw || null) as Gender | null,
      size_ml: size,
      price_cents: price,
      old_price_cents: old,
      installments,
      accords: parseList(text(f, "accords")),
      notes_top: parseList(text(f, "notes_top")),
      notes_heart: parseList(text(f, "notes_heart")),
      notes_base: parseList(text(f, "notes_base")),
      status,
      featured: f.get("featured") === "on",
      sort: sort ?? 0,
    },
  };
}

export type SettingsRow = {
  whatsapp: string;
  address: string | null;
  hours: string | null;
  hero_title: string | null;
  hero_text: string | null;
  notice: string | null;
  faq: { q: string; a: string }[];
  installments_default: Record<Line, number>;
};

/** A changed sales destination requires a deliberate second entry. */
export function confirmWhatsappChange(current: string, next: string, confirmation: string): boolean {
  return current === next || confirmation.replace(/\D/g, "") === next;
}

export function readSettings(f: FormData): Result<SettingsRow> {
  const whatsapp = text(f, "whatsapp").replace(/\D/g, "");
  if (whatsapp.length < 12 || whatsapp.length > 15) {
    return { ok: false, error: "WhatsApp inválido: use DDI + DDD + número, por exemplo 55 61 99999-9999." };
  }
  const installments = {} as Record<Line, number>;
  for (const line of LINES) {
    const n = whole(text(f, `inst_${line}`), 1, 24);
    if (n == null) return { ok: false, error: "Parcelas padrão: de 1 a 24 em cada linha." };
    installments[line] = n;
  }
  const qs = f.getAll("faq_q").map((v) => String(v).trim());
  const as = f.getAll("faq_a").map((v) => String(v).trim());
  const faq: { q: string; a: string }[] = [];
  for (let i = 0; i < qs.length; i++) {
    if (!qs[i] && !as[i]) continue;
    if (!qs[i] || !as[i]) return { ok: false, error: "Cada pergunta do FAQ precisa de pergunta e resposta." };
    faq.push({ q: qs[i], a: as[i] });
  }
  return {
    ok: true,
    value: {
      whatsapp,
      address: optional(f, "address"),
      hours: optional(f, "hours"),
      hero_title: optional(f, "hero_title"),
      hero_text: optional(f, "hero_text"),
      notice: optional(f, "notice"),
      faq,
      installments_default: installments,
    },
  };
}
