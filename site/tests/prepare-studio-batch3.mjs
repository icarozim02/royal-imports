// Lote 3: troca os recortes do PDF (≤480 px, fotos de ambiente, marca d'água) por fotos
// oficiais dos fabricantes. Sem recorte, redesenho, reluz ou ampliação: só redução para
// no máximo 1600 px e WebP sem perdas. Rodar de site/: node tests/prepare-studio-batch3.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import sharp from 'sharp';

const research = '../para-o-gpt/retorno/revisao-imagens/lote3';
const MAX = 1600;
const ARMAF = (handle, box) => ({ url: `https://armaf.uk/products/${handle}`, vendor: 'Armaf', main: 0, box });
// Conferido lado a lado com a foto do catálogo do Deyvid (mesmo frasco). Musamam White
// Intense ficou de fora: o adorno do frasco oficial difere do frasco do catálogo.
const PICKS = {
  'club-de-nuit-woman': ARMAF('club-de-nuit-woman-eau-de-parfum-105ml', 2),
  'club-de-nuit-imperiale': ARMAF('club-de-nuit-imperiale-eau-de-parfum-105ml', 2),
  'club-de-nuit-maleka': ARMAF('club-de-nuit-maleka-eau-de-parfum-105ml', 2),
  'club-de-nuit-intense-man': ARMAF('club-de-nuit-intense-man-eau-de-toilette-105ml', 2),
  'club-de-nuit-urban-elixir': ARMAF('club-de-nuit-urban-man-elixir-eau-de-parfum-105ml', 2),
  'club-de-nuit-untold': ARMAF('club-de-nuit-untold-eau-de-parfum-105ml', 2),
  'infinity-gold': ARMAF('infinity-gold-eau-de-parfum-105ml', 1),
  'raneen': { url: 'https://www.lattafa-usa.com/products/raneen', vendor: 'Lattafa', main: 0, box: 1 },
  'turathi-blue': { url: 'https://br.afnan.com/products/turathi-blue-homme', vendor: 'Afnan', main: 0, box: 2 },
  'durrat-al-aroos': { url: 'https://alwataniah.com/products/durrat-al-aroos', vendor: 'Al Wataniah', main: 0, box: null },
};
// A foto do frasco traz ARMAF no medalhão; o PDF escreveu Lattafa.
const BRAND_FIX = { 'club-de-nuit-imperiale': 'Armaf', 'club-de-nuit-maleka': 'Armaf', 'club-de-nuit-untold': 'Armaf' };

const seed = JSON.parse(await fs.readFile('data/seed.json', 'utf8'));
const before = structuredClone(seed);
const manifest = JSON.parse(await fs.readFile('public/brand/manifest.json', 'utf8'));
const curation = JSON.parse(await fs.readFile('public/brand/catalog-curation.json', 'utf8'));
const presentation = JSON.parse(await fs.readFile('data/photo-presentation.json', 'utf8'));
const galleries = JSON.parse(await fs.readFile('data/product-galleries.json', 'utf8'));
const approvals = JSON.parse(await fs.readFile('../docs/design/aprovacao-imagens.json', 'utf8'));
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const review = [];

for (const [id, pick] of Object.entries(PICKS)) {
  const product = seed.products.find((p) => p.id === id);
  assert(product && product.line === 'arabe_100', id);
  const source = JSON.parse(await fs.readFile(path.join(research, `${id}.json`), 'utf8')).product;
  const records = [];
  for (const [kind, index] of [['official', pick.main], ['package', pick.box]]) {
    if (index == null) continue;
    const input = await fs.readFile(path.join(research, `${id}-${index}.original`));
    const meta = await sharp(input).metadata();
    assert(['png', 'jpeg', 'webp'].includes(meta.format), `${id}: formato ${meta.format}`);
    assert(meta.width >= 600 && meta.height >= 600, `${id}: ${meta.width}x${meta.height}`);
    const resized = meta.width > MAX || meta.height > MAX;
    const output = await sharp(input).resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true }).webp({ lossless: true, effort: 5 }).toBuffer();
    const out = await sharp(output).metadata();
    const file = `products/${id}-${kind}-v1.webp`;
    const target = path.join('public/brand', file);
    const old = await fs.readFile(target).catch((e) => { if (e.code !== 'ENOENT') throw e; return null; });
    if (old) assert(old.equals(output), `Arquivo diferente já existe: ${file}`);
    else await fs.writeFile(target, output, { flag: 'wx' });
    const { data } = await sharp(output).extract({ left: 2, top: 2, width: 1, height: 1 }).flatten({ background: '#ffffff' }).raw().toBuffer({ resolveWithObject: true });
    const surface = '#' + [...data.subarray(0, 3)].map((v) => v.toString(16).padStart(2, '0')).join('');
    const record = {
      id: `official-v1-${id}${kind === 'package' ? '-package' : ''}`, file, width: out.width, height: out.height,
      product_reference: id, component: kind === 'package' ? 'ProductGallery' : 'ProductPhoto',
      source: pick.url, source_image: source.images[index].src.split('?')[0], source_title: source.title, source_vendor: source.vendor,
      origin: `Foto oficial do fabricante (${pick.vendor}); ${resized ? `reduzida de ${meta.width}x${meta.height} para ${out.width}x${out.height}, ` : ''}WebP sem perdas, sem recorte, retoque ou edição generativa`,
      status: 'preview local provisório; autorização comercial pendente',
      source_sha256: sha(input), sha256: sha(output), source_bytes: input.length, bytes: output.length,
    };
    if (!manifest.some((m) => m.file === file)) manifest.push(record);
    presentation[`/brand/${file}`] = { width: out.width, height: out.height, framing: kind === 'package' ? 'package' : 'bottle', surface, scale: 1 };
    records.push(record);
  }
  product.image_path = `/brand/${records[0].file}`;
  curation[id] = product.image_path;
  if (records[1]) galleries[id] = [{ src: `/brand/${records[1].file}`, label: 'Frasco e embalagem' }];
  if (BRAND_FIX[id]) product.brand = BRAND_FIX[id];
  review.push({ id, source: pick.url, source_title: source.title, variants: source.variants.map((v) => v.title),
    match: 'Mesmo frasco da foto do catálogo do Deyvid, conferido lado a lado; volume do fabricante pode diferir do cadastro (ver confirmacoes-deyvid-catalogo.md)',
    files: records.map((r) => `/brand/${r.file}`), reviewer: 'Claude', reviewed_at: '2026-11-23', commercial_permission: 'pendente; somente preview' });
  console.log(id, records.map((r) => `${r.width}x${r.height} ${Math.round(r.bytes / 1024)}KB`).join(' / '));
}

// Só mudam foto e as três marcas corrigidas; preço, notas, volume e settings ficam iguais.
const strip = (s) => s.products.map((p) => Object.fromEntries(Object.entries(p).filter(([k]) => k !== 'image_path' && !(k === 'brand' && BRAND_FIX[p.id]))));
assert.deepEqual(strip(seed), strip(before));
assert.deepEqual(seed.settings, before.settings);
approvals.third_batch = { scope: 'Revisão técnica local, não autorização comercial', items: review };
for (const [file, data] of [['data/seed.json', seed], ['data/photo-presentation.json', presentation], ['data/product-galleries.json', galleries], ['public/brand/catalog-curation.json', curation], ['public/brand/manifest.json', manifest], ['../docs/design/aprovacao-imagens.json', approvals]])
  await fs.writeFile(file, JSON.stringify(data, null, 2) + '\n');
await fs.writeFile(path.join(research, 'resultado.json'), JSON.stringify(review, null, 2));
