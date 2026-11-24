import Link from "next/link";
import { ProductList } from "@/components/admin/ProductList";
import { adminGate } from "@/lib/admin/session";
import type { Product } from "@/lib/catalog/types";

export default async function AdminProducts() {
  const gate = await adminGate();
  if (gate.kind !== "ok") return null; // o layout já cuidou de quem não pode
  // Admin enxerga também os ocultos (RLS products_admin).
  const { data } = await gate.supabase
    .from("products")
    .select("id,line,name,code,brand,price_cents,image_path,status,sort")
    .order("sort").order("id");
  return (
    <main className="mx-auto max-w-3xl px-4 pt-6 pb-24">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-[1.75rem] leading-none">Produtos</h1>
        <Link href="/admin/produto/novo" className="royal-button">Novo produto</Link>
      </div>
      <ProductList products={(data ?? []) as Pick<Product, "id" | "line" | "name" | "code" | "brand" | "price_cents" | "image_path" | "status" | "sort">[]} />
    </main>
  );
}
