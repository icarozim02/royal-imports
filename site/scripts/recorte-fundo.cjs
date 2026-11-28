// Recorta só o fundo claro de estúdio: preenche a partir das bordas e zera o alfa.
// As cores RGB de todos os pixels ficam iguais à fonte; só o canal alfa muda.
// uso (dentro de site/): node scripts/recorte-fundo.cjs <foto> <saida.png> [tolerancia=18] [sombra=46]
// Feito para as fotos de produto (scooters do Deyvid, frascos): fundo liso e claro, produto inteiro dentro da foto.
// eslint-disable-next-line @typescript-eslint/no-require-imports -- ferramenta CommonJS executada diretamente pelo Node
const sharp = require(process.env.SHARP || "sharp");
const [, , src, out, tolArg, shArg] = process.argv;
const TOL = Number(tolArg || 18), SH = Number(shArg || 46);

(async () => {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const px = (i) => [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];
  // cor de fundo = mediana dos cantos
  const corners = [0, W - 1, (H - 1) * W, H * W - 1].map(px);
  const bg = [0, 1, 2].map((c) => corners.map((p) => p[c]).sort((a, b) => a - b)[2]);
  const dist = (i) => { const [r, g, b] = px(i); return Math.max(Math.abs(r - bg[0]), Math.abs(g - bg[1]), Math.abs(b - bg[2])); };
  const sat = (i) => { const [r, g, b] = px(i); return Math.max(r, g, b) - Math.min(r, g, b); };
  // fundo: perto da cor de fundo; sombra: cinza neutro um pouco mais escuro e ligado ao fundo
  const isBg = (i) => { const d = dist(i); return d <= TOL || (d <= SH && sat(i) <= 10); };
  const mark = new Uint8Array(W * H); const q = [];
  const push = (i) => { if (!mark[i] && isBg(i)) { mark[i] = 1; q.push(i); } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (q.length) { const i = q.pop(); const x = i % W, y = (i / W) | 0;
    if (x > 0) push(i - 1); if (x < W - 1) push(i + 1); if (y > 0) push(i - W); if (y < H - 1) push(i + W); }
  // borda suave: pixel do produto vizinho do fundo ganha alfa parcial pela distância da cor
  for (let i = 0; i < W * H; i++) {
    if (mark[i]) { data[i * 4 + 3] = 0; continue; }
    const x = i % W, y = (i / W) | 0;
    const nb = (x > 0 && mark[i - 1]) || (x < W - 1 && mark[i + 1]) || (y > 0 && mark[i - W]) || (y < H - 1 && mark[i + W]);
    if (nb) data[i * 4 + 3] = Math.min(255, Math.round(255 * Math.min(1, dist(i) / (SH + 20))));
  }
  // recorta a área vazia mantendo uma margem
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let i = 0; i < W * H; i++) if (data[i * 4 + 3] > 8) { const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const m = 6; x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(W - 1, x1 + m); y1 = Math.min(H - 1, y1 + m);
  await sharp(data, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .png({ compressionLevel: 9 }).toFile(out);
  console.log(out, `${x1 - x0 + 1}x${y1 - y0 + 1}`, "fundo", bg.join(","));
})();
