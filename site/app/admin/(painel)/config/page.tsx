import { SettingsForm } from "@/components/admin/SettingsForm";
import { adminGate } from "@/lib/admin/session";

export default async function AdminSettings() {
  const gate = await adminGate();
  if (gate.kind !== "ok") return null;
  const { data } = await gate.supabase.from("settings").select("*").eq("singleton", true).maybeSingle();
  if (!data) return <main className="mx-auto max-w-xl px-4 py-10">Configurações não encontradas no banco.</main>;
  return <SettingsForm settings={data} />;
}
