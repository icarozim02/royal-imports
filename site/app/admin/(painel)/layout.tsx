import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "@/app/admin/actions";
import { adminGate } from "@/lib/admin/session";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const gate = await adminGate();
  if (gate.kind === "off") {
    return (
      <main className="mx-auto max-w-xl px-4 py-16">
        <h1 className="text-2xl">Painel desligado</h1>
        <p className="mt-3 text-muted">Este ambiente usa o catálogo de teste (sem Supabase). O painel só funciona com o banco ligado.</p>
      </main>
    );
  }
  if (gate.kind !== "ok" && gate.kind !== "forbidden") redirect("/admin/entrar");
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur">
        <nav aria-label="Painel" className="mx-auto flex max-w-3xl items-center gap-1 px-4 py-2 text-[0.9375rem]">
          <Link href="/admin" className="inline-flex min-h-11 items-center px-2 font-medium">Produtos</Link>
          <Link href="/admin/config" className="inline-flex min-h-11 items-center px-2">Configurações</Link>
          <a href="/" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center px-2 text-muted">Ver site</a>
          <form action={signOut} className="ml-auto"><button className="min-h-11 px-2 text-muted underline">Sair</button></form>
        </nav>
      </header>
      {gate.kind === "forbidden" ? (
        <main className="mx-auto max-w-xl px-4 py-16">
          <h1 className="text-2xl">Sem permissão</h1>
          <p className="mt-3 text-muted">A conta {gate.email} entrou, mas não está liberada para editar o catálogo. Peça ao Ícaro para liberar.</p>
        </main>
      ) : children}
    </>
  );
}
