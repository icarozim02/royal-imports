export function formatPrice(cents: number): string {
  const neg = cents < 0;
  const abs = Math.abs(Math.round(cents));
  const reais = Math.floor(abs / 100)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const cc = String(abs % 100).padStart(2, "0");
  return `${neg ? "-" : ""}R$ ${reais},${cc}`;
}

export function parsePrice(input: string): number | null {
  if (input.includes("-")) return null;
  const s = input.replace(/[^\d.,]/g, "");
  const m =
    s.match(/^(\d{1,3}(?:\.\d{3})+|\d+),(\d{1,2})$/) ?? // 1.299,90 | 259,9
    s.match(/^(\d+)\.(\d{1,2})$/) ?? // 79.90
    s.match(/^(\d{1,3}(?:\.\d{3})+|\d+)()$/); // 1.299 | 79
  if (!m) return null;
  const reais = Number(m[1].replace(/\./g, ""));
  const dec = Number((m[2] + "00").slice(0, 2));
  return reais * 100 + dec;
}
