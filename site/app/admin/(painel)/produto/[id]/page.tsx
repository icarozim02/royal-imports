import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { adminGate } from "@/lib/admin/session";

export default async function EditProduct({ params }: PageProps<"/admin/produto/[id]">) {
  const { id } = await params;
  const gate = await adminGate();
  if (gate.kind !== "ok") return null;
  const { data } = await gate.supabase.from("products").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return <ProductForm product={data} />;
}
