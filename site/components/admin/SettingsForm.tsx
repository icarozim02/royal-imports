"use client";

import { useState, useTransition, type FormEvent } from "react";
import { saveSettings, type ActionResult } from "@/app/admin/actions";
import { field, primary } from "./AccessForm";

type S = { whatsapp: string; address: string | null; hours: string | null; hero_title: string | null; hero_text: string | null;
  notice: string | null; faq: { q: string; a: string }[]; installments_default: Record<string, number> };
const LINES = [["arabe_100", "Árabes 100 ml"], ["arabic_25", "Arabic 25 ml"], ["brand_25", "Brand 25 ml"], ["scooter", "Scooters"], ["kit", "Kits"]];

export function SettingsForm({ settings: s }: { settings: S }) {
  const [faq, setFaq] = useState(s.faq.length ? s.faq : [{ q: "", a: "" }]);
  const [result, setResult] = useState<ActionResult | null>(null);
  const [pending, start] = useTransition();
  const label = "text-sm font-medium";
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    start(async () => setResult(await saveSettings(f)));
  };
  return (
    <main className="mx-auto max-w-xl px-4 pt-6 pb-28">
      <h1 className="text-[1.75rem] leading-tight">Configurações</h1>
      <form onSubmit={submit} className="mt-6 flex flex-col gap-4" noValidate>
        <label className={label}>WhatsApp (com 55 e DDD)<input name="whatsapp" inputMode="tel" defaultValue={s.whatsapp} className={field} /></label>
        <label className={label}>Confirme o novo WhatsApp, se for alterá-lo<input name="confirm_whatsapp" inputMode="tel" autoComplete="off" className={field} /></label>
        <label className={label}>Endereço da loja<input name="address" defaultValue={s.address ?? ""} className={field} /></label>
        <label className={label}>Horário<input name="hours" defaultValue={s.hours ?? ""} placeholder="Seg a sáb, 9h às 18h" className={field} /></label>
        <label className={label}>Aviso no topo do site (vazio = sem aviso)<input name="notice" defaultValue={s.notice ?? ""} className={field} /></label>
        <label className={label}>Título do topo (vazio = padrão)<input name="hero_title" defaultValue={s.hero_title ?? ""} className={field} /></label>
        <label className={label}>Texto do topo (vazio = padrão)<textarea name="hero_text" defaultValue={s.hero_text ?? ""} rows={3} className={`${field} py-2`} /></label>
        <fieldset className="border-t border-line pt-4">
          <legend className="text-sm font-medium">Parcelas sem juros, por linha</legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {LINES.map(([k, name]) => (
              <label key={k} className="text-sm">{name}<input name={`inst_${k}`} inputMode="numeric" defaultValue={s.installments_default[k] ?? 1} className={field} /></label>
            ))}
          </div>
        </fieldset>
        <fieldset className="border-t border-line pt-4">
          <legend className="text-sm font-medium">Perguntas frequentes</legend>
          {faq.map((item, i) => (
            <div key={i} className="mt-3 flex flex-col gap-2">
              <input name="faq_q" defaultValue={item.q} placeholder="Pergunta" aria-label={`Pergunta ${i + 1}`} className={field} />
              <textarea name="faq_a" defaultValue={item.a} placeholder="Resposta" aria-label={`Resposta ${i + 1}`} rows={2} className={`${field} py-2`} />
            </div>
          ))}
          <button type="button" onClick={() => setFaq([...faq, { q: "", a: "" }])} className="mt-3 min-h-11 text-sm underline">+ Pergunta</button>
        </fieldset>
        <div className="fixed inset-x-0 bottom-0 border-t border-line bg-paper px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto max-w-xl">
            <p role="status" className={`min-h-5 text-sm ${result && !result.ok ? "text-scooter" : "text-muted"}`}>{result ? (result.ok ? result.message : result.error) : ""}</p>
            <button className={primary} disabled={pending}>{pending ? "Salvando…" : "Salvar"}</button>
          </div>
        </div>
      </form>
    </main>
  );
}
