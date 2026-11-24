import { getCatalog } from "@/lib/catalog/source";
import { OG_SIZE, shareCard } from "@/lib/og-card";

export const alt = "Royal Imports: perfume árabe original em Planaltina-DF";
export const size = OG_SIZE;
export const contentType = "image/png";

async function heroImage(): Promise<string | null> {
  try {
    const { products } = await getCatalog();
    const p =
      products.find((x) => x.featured && x.status === "ativo" && x.line !== "scooter" && x.image_path) ??
      products.find((x) => x.status === "ativo" && x.line === "arabe_100" && x.image_path);
    return p?.image_path ?? null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  return shareCard({
    headline: ["Perfume árabe original.", "O melhor preço da região."],
    footer: "Loja física em Planaltina-DF · compra pelo WhatsApp",
    imagePath: await heroImage(),
  });
}
