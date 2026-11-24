import { redirect } from "next/navigation";
import { AccessForm } from "@/components/admin/AccessForm";
import { adminGate } from "@/lib/admin/session";

export default async function SignInPage() {
  const gate = await adminGate();
  if (gate.kind === "ok" || gate.kind === "forbidden") redirect("/admin");
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-4 py-12">
      <p className="font-typed text-xs tracking-[0.16em] text-muted uppercase">Royal Imports</p>
      <h1 className="mt-2 text-[1.75rem] leading-tight">Painel da loja</h1>
      {gate.kind === "off" ? (
        <p className="mt-4 text-muted">Painel desligado neste ambiente (catálogo de teste, sem Supabase).</p>
      ) : (
        <AccessForm step={gate.kind === "signed-out" ? "password" : gate.kind} factorId={gate.kind === "verify" ? gate.factorId : undefined} />
      )}
    </main>
  );
}
