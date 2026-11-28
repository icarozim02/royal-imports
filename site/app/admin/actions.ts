"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { confirmWhatsappChange, readProduct, readSettings } from "@/lib/admin/input";
import { requireAdmin } from "@/lib/admin/session";
import { CATALOG_TAG } from "@/lib/catalog/source";
import type { Status } from "@/lib/catalog/types";
import { normalizeProductImage } from "@/lib/images/normalize";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type ActionResult = { ok: true; message: string; id?: string } | { ok: false; error: string };

// Toda gravação: confere sessão + permissão aqui e de novo no banco (RLS), depois
// derruba o cache do catálogo para a página pública mostrar a mudança na hora.
function published(id?: string): ActionResult {
  updateTag(CATALOG_TAG);
  revalidatePath("/admin");
  return { ok: true, message: "Salvo, já está no site.", id };
}

/* ---------- Acesso ---------- */

export async function signIn(_: ActionResult | null, f: FormData): Promise<ActionResult> {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(f.get("email") ?? "").trim(),
    password: String(f.get("password") ?? ""),
  });
  if (error) return { ok: false, error: "E-mail ou senha incorretos." };
  redirect("/admin");
}

export async function startEnroll(): Promise<{ ok: true; factorId: string; qr: string; secret: string } | { ok: false; error: string }> {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Entre de novo." };
  // Recarregar a tela deixa fatores pela metade; apaga os não confirmados antes de criar outro.
  const { data: factors } = await supabase.auth.mfa.listFactors();
  for (const f of factors?.all ?? []) if (f.status === "unverified") await supabase.auth.mfa.unenroll({ factorId: f.id });
  const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: `Royal ${Date.now()}` });
  if (error || !data) return { ok: false, error: "Não consegui gerar o código de segurança. Tente de novo." };
  return { ok: true, factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret };
}

export async function verifyCode(_: ActionResult | null, f: FormData): Promise<ActionResult> {
  const code = String(f.get("code") ?? "").replace(/\D/g, "");
  if (code.length !== 6) return { ok: false, error: "O código tem 6 números." };
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: String(f.get("factorId") ?? ""), code });
  if (error) return { ok: false, error: "Código errado ou vencido. Use o número que está no aplicativo agora." };
  redirect("/admin");
}

export async function signOut(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/entrar");
}

/* ---------- Catálogo ---------- */

export async function setStatus(id: string, status: Status): Promise<ActionResult> {
  if (!["ativo", "esgotado", "oculto"].includes(status)) return { ok: false, error: "Situação inválida." };
  const auth = await requireAdmin();
  if (!auth.ok) return auth;
  const { data, error } = await auth.supabase.from("products").update({ status }).eq("id", id).select("id");
  if (error || !data?.length) return { ok: false, error: "Não salvou. Recarregue a página e tente de novo." };
  return published(id);
}

export async function saveProduct(f: FormData): Promise<ActionResult> {
  const existingId = String(f.get("existing_id") ?? "") || undefined;
  const parsed = readProduct(f, existingId);
  if (!parsed.ok) return parsed;
  const auth = await requireAdmin();
  if (!auth.ok) return auth;
  const supabase = auth.supabase;
  const row: Record<string, unknown> = { ...parsed.value };
  let uploadedPath: string | undefined;

  async function failedSave(error: string): Promise<ActionResult> {
    if (!uploadedPath) return { ok: false, error };
    try {
      const cleanup = await supabase.storage.from("products").remove([uploadedPath]);
      if (!cleanup.error) return { ok: false, error };
    } catch {
      // A gravação já falhou; informe a limpeza pendente mesmo se Storage estiver fora do ar.
    }
    return { ok: false, error: `${error} A foto enviada precisa ser removida do Storage pelo administrador: ${uploadedPath}.` };
  }

  const photo = f.get("photo");
  if (photo instanceof File && photo.size > 0) {
    let image;
    try {
      image = await normalizeProductImage(Buffer.from(await photo.arrayBuffer()));
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : "Não consegui ler essa foto." };
    }
    const path = `${row.id}/${randomUUID()}.webp`;
    const up = await auth.supabase.storage.from("products").upload(path, image.data, { contentType: image.mime, upsert: false });
    if (up.error) return { ok: false, error: "A foto não subiu. Tente de novo." };
    uploadedPath = path;
    row.image_path = auth.supabase.storage.from("products").getPublicUrl(path).data.publicUrl;
  }

  if (existingId) {
    // Revisão: se outra pessoa salvou depois que esta tela abriu, não sobrescreve calado.
    const revision = Number(f.get("revision"));
    const { data, error } = await auth.supabase.from("products").update(row).eq("id", existingId).eq("revision", revision).select("id");
    if (error) return failedSave("O banco recusou: confira os campos.");
    if (!data?.length) return failedSave("Este produto foi alterado em outra tela. Recarregue a página antes de salvar.");
  } else {
    const { error } = await auth.supabase.from("products").insert(row);
    if (error?.code === "23505") return failedSave("Já existe um produto com esse nome ou código.");
    if (error) return failedSave("O banco recusou: confira os campos.");
  }
  return published(String(row.id));
}

export async function saveSettings(f: FormData): Promise<ActionResult> {
  const parsed = readSettings(f);
  if (!parsed.ok) return parsed;
  const auth = await requireAdmin();
  if (!auth.ok) return auth;
  const { data: current, error: readError } = await auth.supabase.from("settings").select("whatsapp,revision").eq("singleton", true).single();
  if (readError || !current) return { ok: false, error: "Não consegui conferir as configurações atuais. Recarregue a página." };
  if (!confirmWhatsappChange(current.whatsapp, parsed.value.whatsapp, String(f.get("confirm_whatsapp") ?? ""))) {
    return { ok: false, error: "Repita o novo WhatsApp para confirmar a troca do número de atendimento." };
  }
  const { data, error } = await auth.supabase.from("settings").update(parsed.value).eq("singleton", true).eq("revision", current.revision).select("singleton");
  if (error || !data?.length) return { ok: false, error: "As configurações mudaram em outra tela. Recarregue antes de salvar." };
  return published();
}
