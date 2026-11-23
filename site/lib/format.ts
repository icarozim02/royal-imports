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
  let s = input.replace(/[^\d.,]/g, "");
  if (!/\d/.test(s)) return null;
  if (s.includes(",")) {
    s = s.replace(/\./g, "").replace(",", ".");
  } else if (s.includes(".")) {
    const i = s.lastIndexOf(".");
    const decimals = s.length - i - 1;
    s = decimals >= 1 && decimals <= 2 ? s.slice(0, i).replace(/\./g, "") + "." + s.slice(i + 1) : s.replace(/\./g, "");
  }
  const n = Number(s);
  return Number.isFinite(n) ? Math.round(n * 100) : null;
}
