"use client";

/* eslint-disable @next/next/no-img-element -- o QR é um data: URI gerado pelo Supabase. */
import { useActionState, useState } from "react";
import { signIn, startEnroll, verifyCode, type ActionResult } from "@/app/admin/actions";

export const field = "mt-1 block min-h-12 w-full border border-line bg-white px-3 text-base";
export const primary = "royal-button w-full disabled:opacity-60";

function Problem({ state }: { state: ActionResult | null }) {
  return <p role="alert" className="min-h-6 text-sm text-scooter">{state && !state.ok ? state.error : ""}</p>;
}

export function AccessForm({ step, factorId }: { step: "password" | "enroll" | "verify"; factorId?: string }) {
  if (step === "password") return <PasswordStep />;
  if (step === "enroll") return <EnrollStep />;
  return <CodeStep factorId={factorId!} intro="Abra o aplicativo autenticador e digite o código de 6 números da Royal." />;
}

function PasswordStep() {
  const [state, action, pending] = useActionState(signIn, null);
  return (
    <form action={action} className="mt-8 flex flex-col gap-4">
      <label className="text-sm font-medium">E-mail
        <input name="email" type="email" autoComplete="username" required className={field} />
      </label>
      <label className="text-sm font-medium">Senha
        <input name="password" type="password" autoComplete="current-password" required className={field} />
      </label>
      <Problem state={state} />
      <button className={primary} disabled={pending}>{pending ? "Entrando…" : "Entrar"}</button>
    </form>
  );
}

function EnrollStep() {
  const [enroll, setEnroll] = useState<Awaited<ReturnType<typeof startEnroll>> | null>(null);
  const [busy, setBusy] = useState(false);
  if (!enroll || !enroll.ok) {
    return (
      <div className="mt-8 flex flex-col gap-4">
        <p className="text-muted">Primeiro acesso: o painel pede um segundo passo de segurança. Instale um aplicativo autenticador no celular (Google Authenticator ou Microsoft Authenticator) e toque abaixo.</p>
        {enroll && !enroll.ok ? <p role="alert" className="text-sm text-scooter">{enroll.error}</p> : null}
        <button type="button" className={primary} disabled={busy} onClick={async () => { setBusy(true); setEnroll(await startEnroll()); setBusy(false); }}>
          {busy ? "Gerando…" : "Gerar código de segurança"}
        </button>
      </div>
    );
  }
  return (
    <div className="mt-8">
      <p className="text-muted">No aplicativo, toque em “adicionar” e leia o QR. No próprio celular, copie a chave abaixo e cole no aplicativo.</p>
      <img src={enroll.qr} alt="QR do código de segurança" width={192} height={192} className="mt-4 bg-white p-2" />
      <p className="mt-3 text-sm">Chave: <code className="break-all font-typed select-all">{enroll.secret}</code></p>
      <CodeStep factorId={enroll.factorId} intro="Depois digite o código de 6 números que o aplicativo mostrar." />
    </div>
  );
}

function CodeStep({ factorId, intro }: { factorId: string; intro: string }) {
  const [state, action, pending] = useActionState(verifyCode, null);
  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      <p className="text-muted">{intro}</p>
      <input type="hidden" name="factorId" value={factorId} />
      <label className="text-sm font-medium">Código
        <input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" maxLength={7} required className={`${field} tracking-[0.3em]`} />
      </label>
      <Problem state={state} />
      <button className={primary} disabled={pending}>{pending ? "Conferindo…" : "Confirmar"}</button>
    </form>
  );
}
