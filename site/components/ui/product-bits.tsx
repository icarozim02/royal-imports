import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { displayName } from "@/lib/catalog/select";
import type { Product } from "@/lib/catalog/types";
import { formatPrice } from "@/lib/format";
import { lineLabel } from "@/lib/whatsapp";
import { PriceValue } from "@/components/motion/PriceRoll";
import { photoPresentation } from "@/lib/images/presentation";

/** Tira de papel com fio de 1px e ponta cortada. */
export function Strip({
  children,
  className = "",
  faceClassName = "",
  cut,
  as: Tag = "div",
  ...data
}: {
  children: ReactNode;
  className?: string;
  faceClassName?: string;
  cut?: number;
  as?: "div" | "li";
} & Record<`data-${string}`, string | number | undefined>) {
  const style = cut ? ({ "--cut": `${cut}px` } as CSSProperties) : undefined;
  return (
    <Tag className={`strip ${className}`} style={style} {...data}>
      <div className={`strip-face ${faceClassName}`}>{children}</div>
    </Tag>
  );
}

export function altFor(p: Product): string {
  return `${displayName(p)}, ${lineLabel(p.line)}`;
}

/** Linha curta acima do nome: marca (árabes) ou coleção, e o tamanho. */
export function productMeta(p: Product): string {
  const who = p.line === "arabe_100" && p.brand ? p.brand : lineLabel(p.line);
  // Espaços inseparáveis: a linha quebra como "Lattafa ·" / "100 ml", nunca "100" / "ml".
  return p.size_ml != null ? `${who} · ${p.size_ml} ml` : who;
}

export function hasNotes(p: Product): boolean {
  return p.notes_top.length + p.notes_heart.length + p.notes_base.length > 0;
}

export const NOTE_TIERS = [
  { key: "notes_top", label: "Topo" },
  { key: "notes_heart", label: "Coração" },
  { key: "notes_base", label: "Base" },
] as const;

export function tiersOf(p: Product) {
  return NOTE_TIERS.map((t) => ({ label: t.label, notes: p[t.key] })).filter((t) => t.notes.length > 0);
}

/**
 * "R$" pequeno e o número grande, em algarismos tabulares.
 * Com `rollKey`, os dígitos rolam uma vez quando o preço entra na tela.
 */
export function PriceTag({
  cents,
  className = "",
  rollKey,
}: {
  cents: number | null;
  className?: string;
  rollKey?: string;
}) {
  if (cents == null) {
    return <span className={`font-wide font-semibold ${className}`}>Consulte</span>;
  }
  const [, value] = formatPrice(cents).split(" ");
  return (
    <span
      className={`relative font-wide font-semibold tabular-nums leading-none tracking-[-0.02em] ${className}`}
      data-price
    >
      <span className="mr-[0.18em] align-[0.36em] text-[length:max(0.42em,11px)] font-medium tracking-normal">R$</span>
      <PriceValue text={value} rollKey={rollKey} />
    </span>
  );
}

export function OldPrice({ cents, className = "" }: { cents: number; className?: string }) {
  return (
    <s className={`tabular-nums text-muted decoration-1 ${className}`}>
      <span className="sr-only">De </span>
      {formatPrice(cents)}
    </s>
  );
}

/** Foto em retângulo alto ou, sem foto, um cartão tipográfico (nunca imagem quebrada). */
export function ProductPhoto({
  p,
  sizes,
  preload = false,
  eager = false,
  alt,
  className = "",
  nameClassName = "text-[clamp(1.5rem,7vw,2.25rem)]",
}: {
  p: Product;
  sizes: string;
  preload?: boolean;
  eager?: boolean;
  alt?: string;
  className?: string;
  nameClassName?: string;
}) {
  const soldOut = p.status === "esgotado";
  if (!p.image_path) {
    return (
      <div
        data-fallback
        className={`relative flex aspect-[4/5] flex-col justify-between overflow-hidden bg-paper-deep p-[8%] ${className}`}
        role="img"
        aria-label={altFor(p)}
      >
        <span className="font-typed text-xs uppercase tracking-[0.12em] text-muted">
          {lineLabel(p.line)}
        </span>
        <span className={`font-wide font-light leading-[0.95] tracking-[-0.02em] break-words ${nameClassName}`}>
          {displayName(p)}
        </span>
        <span className="font-typed text-xs text-muted">
          {[p.family, p.size_ml != null ? `${p.size_ml} ml` : null].filter(Boolean).join(" · ")}
        </span>
      </div>
    );
  }
  const photo = photoPresentation(p.image_path);
  return (
    <div data-photo-framing={photo?.framing} style={photo ? { "--photo-surface": photo.surface, "--photo-scale": photo.scale ?? 1 } as CSSProperties : undefined} className={`product-photo relative overflow-hidden ${className}`}>
      <Image
        src={p.image_path}
        alt={alt ?? altFor(p)}
        fill
        sizes={sizes}
        // Frasco do hero (LCP): fetchpriority=high no próprio <img>, que já vem no topo do
        // HTML. O Next 16 não deixa somar preload e fetchPriority, e o Lighthouse cobrava a prioridade.
        fetchPriority={preload ? "high" : undefined}
        loading={preload || eager ? "eager" : undefined}
        className={soldOut ? "grayscale-[0.7] opacity-80" : ""}
      />
    </div>
  );
}
