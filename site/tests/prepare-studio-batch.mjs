// Copies curated local preview sources without decoding or editing product pixels.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';

const batch = ['yara', 'yara-moi', 'asad-bourbon', 'khamrah', 'eclaire', 'hawas-kobra'];
const seed = JSON.parse(await fs.readFile('data/seed.json','utf8'));
const before = structuredClone(seed);
const manifest = JSON.parse(await fs.readFile('public/brand/manifest.json','utf8'));
const curation = JSON.parse(await fs.readFile('public/brand/catalog-curation.json','utf8'));
const presentation = JSON.parse(await fs.readFile('data/photo-presentation.json','utf8').catch(e=>{if(e.code!=='ENOENT')throw e;return '{}';}));
const previousApproval = JSON.parse(await fs.readFile('../docs/design/aprovacao-imagens.json','utf8').catch(e=>{if(e.code!=='ENOENT')throw e;return '{}';}));
const reviews = [];
await fs.mkdir('public/brand/products',{recursive:true});
await fs.mkdir('../para-o-gpt/retorno/revisao-imagens/originais',{recursive:true});
for (const id of batch) {
  const product = seed.products.find(p=>p.id===id);
  const original = manifest.find(m=>m.id===(id==='yara'?'yara-studio':`king-${id}`));
  assert(original?.file && original.width && original.height);
  const bytes = await fs.readFile(path.join('public/brand',original.file));
  const hash = crypto.createHash('sha256').update(bytes).digest('hex');
  if (original.sha256) assert.equal(hash,original.sha256);
  const file = `products/${id}-studio-v1.webp`;
  const target = path.join('public/brand',file);
  const existing = await fs.readFile(target).catch(e=>{if(e.code!=='ENOENT')throw e;return null;});
  if (existing) assert(existing.equals(bytes),'Refusing to overwrite a different master');
  else await fs.writeFile(target,bytes,{flag:'wx'});
  await fs.copyFile(path.join('public/brand',original.file),`../para-o-gpt/retorno/revisao-imagens/originais/${id}.webp`);
  product.image_path = `/brand/${file}`;
  curation[id] = product.image_path;
  if (!manifest.some(m=>m.file===file)) manifest.push({
    id:`studio-v1-${id}`,file,width:original.width,height:original.height,
    component:'ProductPhoto / Hero / Collections',product_reference:id,
    origin:'Cópia binária da fonte curada existente; sem edição, reamostragem ou geração do produto',
    source:original.source,source_image:original.source_image??null,source_file:`/brand/${original.file}`,
    source_sha256:hash,sha256:hash,status:'preview local; direitos comerciais pendentes',
  });
  reviews.push({id,file:product.image_path,reviewer:'Codex',reviewed_at:'2026-11-23',
    visual:'Corpo, tampa e inscrições preservados por cópia binária; fonte confrontada com catálogo',
    source:original.source,commercial_permission:'pendente; somente preview',sha256:hash});
}
for (const m of manifest.filter(m=>m.file.startsWith('king-')||m.file==='yara-studio.webp'||m.file.startsWith('products/'))) {
  const id = m.product_reference;
  const portrait = m.width < m.height * .7;
  const packagePhoto = ['asad','intrude','maahir-legacy'].includes(id)||m.id==='king-asad-bourbon-package';
  presentation[`/brand/${m.file}`] ??= {width:m.width,height:m.height,
    framing:portrait?'portrait':packagePhoto?'package':'bottle',surface:portrait?'#f6f6f6':'#f7f7f7'};
}
for (const m of manifest) {
  if (m.file==='papel-olfativo.webp') m.component='sem uso após revisão de imagens';
  if (['baunilha.webp','bergamota.webp','madeiras.webp'].includes(m.file)) m.component='sem uso; referência arquivada';
}
const pendingPackaging = [];
for (const product of seed.products.filter(p=>p.line==='brand_25'||p.line==='arabic_25')) {
  const artwork = `/catalog/${product.id}.webp`;
  const exists = await fs.stat(path.join('public',artwork)).then(()=>true).catch(e=>{if(e.code!=='ENOENT')throw e;return false;});
  pendingPackaging.push({id:product.id,artwork:exists?artwork:null,status:'Foto da embalagem física pendente; arte não aprovada para representar o item vendido'});
  product.image_path = null;
  curation[product.id] = null;
}
const commercialFields = snapshot => snapshot.products.map(product=>{
  const copy = {...product};
  delete copy.image_path;
  return copy;
});
assert.deepEqual(commercialFields(seed),commercialFields(before));
await fs.writeFile('data/seed.json',JSON.stringify(seed,null,2)+'\n');
await fs.writeFile('data/photo-presentation.json',JSON.stringify(presentation,null,2)+'\n');
await fs.writeFile('public/brand/manifest.json',JSON.stringify(manifest,null,2)+'\n');
await fs.writeFile('public/brand/catalog-curation.json',JSON.stringify(curation,null,2)+'\n');
await fs.writeFile('../docs/design/aprovacao-imagens.json',JSON.stringify({...previousApproval,scope:'Lote 1; revisão técnica local, não autorização comercial',items:reviews,pendingPackaging},null,2)+'\n');
console.log('6 masters copied byte-for-byte; 12 small bottles awaiting physical photographs; commercial fields unchanged.');
