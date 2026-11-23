// Lossless format conversion and source audit; no crop, redraw, relighting or upscale.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import sharp from 'sharp';

const research='../para-o-gpt/retorno/revisao-imagens/lote2';
const candidates=JSON.parse(await fs.readFile(`${research}/candidatos.json`,'utf8'));
candidates.push({id:'bad-femme',url:'https://oscarfragrance.com/en/products/bad-femme/',title:'B.A.D. Femme - Maison Alhambra',vendor:'Maison Alhambra',options:['100ML'],images:[{source:'https://scentos.s3.eu-central-1.amazonaws.com/products/user-2/1000259943-1765663751769-ggyx7y.png',file:path.resolve(`${research}/bad-femme-1.original`)}]});
const seed=JSON.parse(await fs.readFile('data/seed.json','utf8'));
const before=structuredClone(seed);
const manifest=JSON.parse(await fs.readFile('public/brand/manifest.json','utf8'));
const curation=JSON.parse(await fs.readFile('public/brand/catalog-curation.json','utf8'));
const presentation=JSON.parse(await fs.readFile('data/photo-presentation.json','utf8'));
const galleries=JSON.parse(await fs.readFile('data/product-galleries.json','utf8'));
const approvals=JSON.parse(await fs.readFile('../docs/design/aprovacao-imagens.json','utf8'));
const review=[];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const pixels=b=>sharp(b).ensureAlpha().raw().toBuffer();
await fs.mkdir('public/brand/products',{recursive:true});
for(const candidate of candidates.filter(c=>!c.error)){
  const product=seed.products.find(p=>p.id===candidate.id);
  assert(product&&product.line==='arabe_100'&&product.size_ml===100);
  const official=candidate.url.startsWith('https://www.lattafa-usa.com/');
  const images=official?candidate.images.slice(0,2):candidate.images.slice(0,1);
  const records=[];
  for(const [i,photo] of images.entries()){
    const input=await fs.readFile(photo.file);
    const meta=await sharp(input).metadata();
    assert(meta.width>=1000&&meta.height>=1000);
    const output=meta.format==='webp'?input:await sharp(input).webp({lossless:true,effort:5}).toBuffer();
    const sourcePixels=await pixels(input),outPixels=await pixels(output);
    assert(sourcePixels.equals(outPixels),`Decoded pixels changed: ${candidate.id}`);
    const file=`products/${candidate.id}-${i===0?'studio':'package'}-v1.webp`;
    const target=path.join('public/brand',file);
    const old=await fs.readFile(target).catch(e=>{if(e.code!=='ENOENT')throw e;return null;});
    if(old)assert(old.equals(output),'Refusing to overwrite a different reviewed asset');
    else await fs.writeFile(target,output,{flag:'wx'});
    const record={id:`studio-v1-${candidate.id}${i?'-package':''}`,file,width:meta.width,height:meta.height,
      product_reference:candidate.id,component:i?'ProductGallery':'ProductPhoto',
      source:candidate.url,source_image:photo.source,source_title:candidate.title,
      origin:meta.format==='webp'?'Fonte externa copiada sem edição; autoria na fonte não certificada':'Fonte externa convertida para WebP sem perdas; pixels decodificados iguais ao original, sem edição generativa',
      status:'preview local provisório; autorização comercial pendente',
      source_sha256:sha(input),sha256:sha(output),source_pixel_sha256:sha(sourcePixels),pixel_sha256:sha(outPixels),
      source_bytes:input.length,bytes:output.length};
    if(!manifest.some(m=>m.file===file))manifest.push(record);
    const framing=i?'package':'bottle';
    const scale=official&&!i?1.15:1;
    presentation[`/brand/${file}`]={width:meta.width,height:meta.height,framing,surface:candidate.id==='bad-femme'?'#ffffff':official?'#f6f6f6':'#f7f7f7',scale};
    records.push(record);
  }
  product.image_path=`/brand/${records[0].file}`;
  curation[product.id]=product.image_path;
  if(records.length>1)galleries[product.id]=[{src:`/brand/${records[1].file}`,label:'Frasco e embalagem'}];
  review.push({id:product.id,source:candidate.url,source_title:candidate.title,options:candidate.options,
    match:product.id==='tiara'?'Correspondência visual com Tiara Pink, frasco rosa com base clara e tampa dourada; nome Royal mantido':product.id==='attar-we-sal'?'Alias de grafia: Attar We Sal / Attar Al Wesal; mesmo frasco preto, relevo frontal e tampa translúcida':product.id==='vulcan-feu'?'100ml confirmado na página French Avenue; 1OO ML é grafia da referência King':'Nome/variante/volume e embalagem confrontados com catálogo Royal',
    files:records.map(r=>`/brand/${r.file}`),reviewer:'Codex',reviewed_at:'2026-11-23',commercial_permission:'pendente; somente preview'});
  console.log(product.id,records.map(r=>`${r.width}x${r.height} ${Math.round(r.bytes/1024)}KB`).join(' / '));
}
const withoutPhotos=s=>s.products.map(p=>Object.fromEntries(Object.entries(p).filter(([key])=>key!=='image_path')));
assert.deepEqual(withoutPhotos(seed),withoutPhotos(before));
assert.deepEqual(seed.settings,before.settings);
approvals.second_batch={scope:'Revisão técnica local, não autorização comercial',items:review};
for(const [file,data] of [['data/seed.json',seed],['data/photo-presentation.json',presentation],['data/product-galleries.json',galleries],['public/brand/catalog-curation.json',curation],['public/brand/manifest.json',manifest],['../docs/design/aprovacao-imagens.json',approvals]])await fs.writeFile(file,JSON.stringify(data,null,2)+'\n');
await fs.writeFile(`${research}/resultado.json`,JSON.stringify(review,null,2));
