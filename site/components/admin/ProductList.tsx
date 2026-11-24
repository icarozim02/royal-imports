"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { setStatus } from "@/app/admin/actions";
import { displayName } from "@/lib/catalog/select";
import type { Line, Product, Status } from "@/lib/catalog/types";
import { formatPrice } from "@/lib/format";

type Row = Pick<Product, "id" | "line" | "name" | "code" | "brand" | "price_cents" | "image_path" | "status" | "sort">;
const LINES: { line: Line | "todas"; label: string }[] = [
  { line: "todas", label: "Todas" },
  { line: "arabe_100", label: "Árabes" },
  { line: "arabic_25", label: "Arabic 25" },
  { line: "brand_25", label: "Brand 25" },
  { line: "scooter", label: "Scooters" },
];
const STATUS_LABEL: Record<Status, string> = { ativo: "À venda", esgotado: "Esgotado", oculto: "Escondido" };

export function ProductList({ products }: { products: Row[] }) {
  const [line, setLine] = useState<Line | "todas">("todas");
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const q = query.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
    return products.filter((p) => (line === "todas" || p.line === line) &&
      (!q || `${p.name} ${p.code ?? ""} ${p.brand ?? ""}`.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().includes(q)));
  }, [products, line, query]);

  return (
    <>
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por nome ou código" aria-label="Buscar produto"
        className="mt-6 block min-h-12 w-full border border-line bg-white px-3 text-base" />
      <div role="group" aria-label="Linha" className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {LINES.map((l) => (
          <button key={l.line} type="button" aria-pressed={line === l.line} onClick={() => setLine(l.line)}
            className="min-h-11 shrink-0 border border-line px-3 text-sm aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper">{l.label}</button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">{shown.length} produto(s)</p>
      <ul className="mt-2 divide-y divide-line border-y border-line">
        {shown.map((p) => <ProductRow key={p.id} p={p} />)}
      </ul>
    </>
  );
}

function ProductRow({ p }: { p: Row }) {
  const [status, setLocal] = useState(p.status);
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  return (
    <li className="flex items-center gap-3 py-3" data-admin-product={p.id}>
      <div className="relative h-16 w-12 shrink-0 bg-white">
        {p.image_path ? <Image src={p.image_path} alt="" fill sizes="48px" className="object-contain" /> : null}
      </div>
      <div className="min-w-0 flex-1">
        <Link href={`/admin/produto/${encodeURIComponent(p.id)}`} className="block truncate font-medium underline-offset-2 hover:underline">{displayName(p as Product)}</Link>
        <p className="text-sm text-muted">{p.price_cents != null ? formatPrice(p.price_cents) : "Sem preço"}{msg ? ` · ${msg}` : ""}</p>
      </div>
      <select aria-label={`Situação de ${displayName(p as Product)}`} value={status} disabled={pending}
        onChange={(e) => {
          const next = e.target.value as Status;
          const before = status;
          setLocal(next);
          start(async () => {
            const r = await setStatus(p.id, next);
            if (r.ok) setMsg("salvo");
            else { setLocal(before); setMsg(r.error); }
          });
        }}
        className="min-h-11 border border-line bg-white px-2 text-sm">
        {(Object.keys(STATUS_LABEL) as Status[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
      </select>
    </li>
  );
}
