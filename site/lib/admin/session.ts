import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { catalogMode } from "@/lib/catalog/source";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Em que passo do acesso a pessoa está. A tela decide o que mostrar; o banco decide o que
// ela pode gravar (RLS: admin ativo em private.admins + sessão com MFA, aal2).
export type AdminGate =
  | { kind: "off" }
  | { kind: "signed-out" }
  | { kind: "enroll" }
  | { kind: "verify"; factorId: string }
  | { kind: "forbidden"; email: string }
  | { kind: "ok"; supabase: SupabaseClient; email: string };

export async function adminGate(): Promise<AdminGate> {
  if (catalogMode(process.env) !== "supabase") return { kind: "off" };
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { kind: "signed-out" };

  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.currentLevel !== "aal2") {
    const { data: factors } = await supabase.auth.mfa.listFactors();
    const totp = factors?.totp.find((f) => f.status === "verified");
    return totp ? { kind: "verify", factorId: totp.id } : { kind: "enroll" };
  }
  const { data: isAdmin } = await supabase.rpc("catalog_admin_status");
  if (isAdmin !== true) return { kind: "forbidden", email: user.email ?? "" };
  return { kind: "ok", supabase, email: user.email ?? "" };
}

/** Para as ações de gravação: sessão vencida ou sem permissão vira "Entre de novo". */
export async function requireAdmin(): Promise<{ ok: true; supabase: SupabaseClient } | { ok: false; error: string }> {
  const gate = await adminGate();
  if (gate.kind === "ok") return { ok: true, supabase: gate.supabase };
  if (gate.kind === "forbidden") return { ok: false, error: "Esta conta não tem permissão para editar o catálogo." };
  return { ok: false, error: "Entre de novo." };
}
