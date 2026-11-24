export const PERFUME_COLLECTIONS = [
  { line: "arabe_100", name: "Perfumes Árabes", format: "Frascos originais", description: "Perfumes de diversas marcas e famílias olfativas." },
  { line: "arabic_25", name: "Arabic Collection", format: "Árabes · 25 ml", description: "Perfumaria árabe em frascos de 25 ml." },
  { line: "brand_25", name: "Brand Collection", format: "Por código · 25 ml", description: "Escolha pelo código ou pela família olfativa, em frascos de 25 ml." },
] as const;

export type PerfumeLine = typeof PERFUME_COLLECTIONS[number]["line"];
