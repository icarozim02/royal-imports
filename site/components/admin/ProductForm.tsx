"use client";

/* eslint-disable @next/next/no-img-element -- prévia local (blob:) da foto escolhida. */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { saveProduct, type ActionResult } from "@/app/admin/actions";
import { shrinkPhoto } from "@/lib/admin/photo";
import { formatPrice } from "@/lib/format";
import { PERFUME_COLLECTIONS } from "@/lib/catalog/collections";
import { field, primary } from "./AccessForm";

type Editable = {
  id: string; line: string; name: string; code: string | null; family: string | null; brand: string | null;
  gender: string | null; size_ml: number | null; price_cents: number | null; old_price_cents: number | null;
  installments: number | null; accords: string[]; notes_top: string[]; notes_heart: string[]; notes_base: string[];
  image_path: string | null; status: string; featured: boolean; sort: number; revision: number;
};

const money = (c: number | null) => (c == null ? "" : formatPrice(c).replace("R$ ", ""));

// Envio manual (não usa <form action>): o React 19 limparia os campos depois da ação, e
// com sessão vencida o Deyvid perderia o que digitou. Aqui nada some até salvar.
export function ProductForm({ product: p }: { product: Editable | null }) {
  const router = useRouter();
  const [result, setResult] = useState<ActionResult | null>(null);
  const [preview, setPreview] = useState<string | null>(p?.image_path ?? null);
  const [pending, start] = useTransition();
  const [line, setLine] = useState(p?.line ?? "arabe_100");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const photo = f.get("photo");
    if (photo instanceof File && photo.size > 0) {
      try { f.set("photo", await shrinkPhoto(photo)); }
      catch (err) { setResult({ ok: false, error: (err as Error).message }); return; }
    } else f.delete("photo");
    start(async () => {
      const r = await saveProduct(f);
      setResult(r);
      if (r.ok && !p && r.id) router.replace(`/admin/produto/${encodeURIComponent(r.id)}`);
      else if (r.ok) router.refresh();
    });
  }

  const label = "text-sm font-medium";
  return (
    <main className="mx-auto max-w-xl px-4 pt-6 pb-28">
      <Link href="/admin" className="text-sm text-muted underline">← Produtos</Link>
      <h1 className="mt-3 text-[1.75rem] leading-tight">{p ? p.name : "Novo produto"}</h1>
      <form onSubmit={submit} className="mt-6 flex flex-col gap-4" noValidate>
        {p ? <><input type="hidden" name="existing_id" value={p.id} /><input type="hidden" name="revision" value={p.revision} /></> : null}

        <div className="flex items-end gap-4">
          <div className="relative h-36 w-28 shrink-0 border border-line bg-white">
            {preview ? <img src={preview} alt="" className="h-full w-full object-contain" /> : <span className="grid h-full place-items-center text-xs text-muted">Sem foto</span>}
          </div>
          <label className={label}>Foto (frasco de frente, fundo claro)
            <input name="photo" type="file" accept="image/*" capture="environment" className="mt-1 block text-sm"
              onChange={(e) => { const file = e.target.files?.[0]; if (file) setPreview(URL.createObjectURL(file)); }} />
          </label>
        </div>

        <label className={label}>Linha
          <select name="line" value={line} onChange={(e) => setLine(e.target.value)} className={field}>
            {PERFUME_COLLECTIONS.map(collection => <option key={collection.line} value={collection.line}>{collection.name} · {collection.format}</option>)}
            <option value="scooter">Scooter</option>
          </select>
        </label>
        {line === "brand_25" ? (
          <p className="text-sm text-muted">Brand Collection: o nome no site é “Brand Nº código”. Não escreva nome de grife em nenhum campo.</p>
        ) : (
          <label className={label}>Nome<input name="name" defaultValue={p?.name ?? ""} required className={field} /></label>
        )}
        <div className="grid grid-cols-2 gap-3">
          <label className={label}>Código<input name="code" defaultValue={p?.code ?? ""} className={field} /></label>
          {line === "brand_25" ? null : <label className={label}>Marca<input name="brand" defaultValue={p?.brand ?? ""} className={field} /></label>}
          <label className={label}>Preço (R$)<input name="price" inputMode="decimal" defaultValue={money(p?.price_cents ?? null)} placeholder="259,90" className={field} /></label>
          <label className={label}>Preço antigo<input name="old_price" inputMode="decimal" defaultValue={money(p?.old_price_cents ?? null)} placeholder="só em promoção" className={field} /></label>
          <label className={label}>Tamanho (ml)<input name="size_ml" inputMode="numeric" defaultValue={p?.size_ml ?? ""} className={field} /></label>
          <label className={label}>Parcelas<input name="installments" inputMode="numeric" defaultValue={p?.installments ?? ""} placeholder="padrão" className={field} /></label>
        </div>
        <label className={label}>Público
          <select name="gender" defaultValue={p?.gender ?? ""} className={field}>
            <option value="">Não informar</option><option value="feminino">Feminino</option>
            <option value="masculino">Masculino</option><option value="unissex">Unissex</option>
          </select>
        </label>
        <label className={label}>Família olfativa<input name="family" defaultValue={p?.family ?? ""} className={field} /></label>
        <label className={label}>Acordes (separe por vírgula)<input name="accords" defaultValue={p?.accords.join(", ") ?? ""} className={field} /></label>
        <label className={label}>Notas de topo<input name="notes_top" defaultValue={p?.notes_top.join(", ") ?? ""} className={field} /></label>
        <label className={label}>Notas de coração<input name="notes_heart" defaultValue={p?.notes_heart.join(", ") ?? ""} className={field} /></label>
        <label className={label}>Notas de fundo<input name="notes_base" defaultValue={p?.notes_base.join(", ") ?? ""} className={field} /></label>
        <div className="grid grid-cols-2 gap-3">
          <label className={label}>Situação
            <select name="status" defaultValue={p?.status ?? "oculto"} className={field}>
              <option value="ativo">À venda</option><option value="esgotado">Esgotado</option><option value="oculto">Escondido</option>
            </select>
          </label>
          <label className={label}>Ordem<input name="sort" inputMode="numeric" defaultValue={p?.sort ?? 1000} className={field} /></label>
        </div>
        <label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" name="featured" defaultChecked={p?.featured ?? false} className="size-5" /> Destaque (aparece no topo do site)</label>

        <div className="fixed inset-x-0 bottom-0 border-t border-line bg-paper px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto max-w-xl">
            <p role="status" className={`min-h-5 text-sm ${result && !result.ok ? "text-scooter" : "text-muted"}`}>
              {result ? (result.ok ? result.message : result.error) : ""}
            </p>
            <button className={primary} disabled={pending}>{pending ? "Salvando…" : "Salvar"}</button>
          </div>
        </div>
      </form>
    </main>
  );
}
