// Public storefront product JSON; downloads candidates outside public, never edits seed.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from '@playwright/test';

const out='../para-o-gpt/retorno/revisao-imagens/lote2';
await fs.mkdir(out,{recursive:true});
const sources=[
  ['fakhar-rose','https://www.lattafa-usa.com/products/fakhar'],
  ['victoria','https://www.lattafa-usa.com/products/victoria'],
  ['angham','https://www.lattafa-usa.com/products/angham'],
  ['tharwah-gold','https://www.lattafa-usa.com/products/tharwah-gold'],
  ['fakhar-black','https://www.lattafa-usa.com/products/fakhar-men'],
  ['his-confession','https://www.lattafa-usa.com/products/his-confession'],
  ['the-kingdom','https://www.lattafa-usa.com/products/the-kingdom'],
];
const result=[];
for(const [id,url] of sources){
  try {
    const cache=path.join(out,`${id}.json`);
    let product;
    try{product=JSON.parse(await fs.readFile(cache,'utf8'));}catch(e){
      if(e.code!=='ENOENT')throw e;
      const response=await fetch(url+'.js',{signal:AbortSignal.timeout(25000)});
      if(!response.ok)throw new Error(`HTTP ${response.status}`);
      product=await response.json();
      await fs.writeFile(cache,JSON.stringify(product,null,2));
    }
    const images=[];
    for(const [i,raw] of product.images.slice(0,2).entries()){
      const source=typeof raw==='string'?raw:raw.src;
      const imageUrl=source.startsWith('//')?'https:'+source:source;
      const file=path.join(out,`${id}-${i+1}.original`);
      let buffer=await fs.readFile(file).catch(e=>{if(e.code!=='ENOENT')throw e;return null;});
      if(!buffer){
        const response=await fetch(imageUrl,{signal:AbortSignal.timeout(25000)});
        if(!response.ok)throw new Error(`Image HTTP ${response.status}`);
        buffer=Buffer.from(await response.arrayBuffer());
        await fs.writeFile(file,buffer);
      }
      const m=await sharp(buffer).metadata();
      images.push({source:imageUrl,file:path.resolve(file),width:m.width,height:m.height,format:m.format});
    }
    result.push({id,url,title:product.title,vendor:product.vendor,options:product.options,images});
    console.log(id,product.title,JSON.stringify(product.options),images.map(i=>`${i.width}x${i.height}`).join(','));
  }catch(e){result.push({id,url,error:e.message});console.log(id,e.message);}
}
const supplements=JSON.parse(await fs.readFile(path.join(out,'buscas-complementares.json'),'utf8'));
for(const [id,query,name] of [
  ['attar-we-sal','Attar','Al Wataniah - Attar Al Wesal'],
  ['vulcan-feu','Vulcan','French Avenue - Vulcan Feu'],
  ['tiara','Tiara','Al Wataniah - Tiara Pink'],
]){
  const p=supplements.find(s=>s.query===query)?.matches.find(p=>p.name===name);
  if(!p)throw new Error(`Missing reviewed candidate ${id}`);
  const images=[];
  for(const [i,img] of p.images.entries()){
    const file=path.join(out,`${id}-${i+1}.original`);
    let buffer=await fs.readFile(file).catch(e=>{if(e.code!=='ENOENT')throw e;return null;});
    if(!buffer){const response=await fetch(img.src,{signal:AbortSignal.timeout(25000)});if(!response.ok)throw new Error(`HTTP ${response.status}`);buffer=Buffer.from(await response.arrayBuffer());await fs.writeFile(file,buffer);}
    const m=await sharp(buffer).metadata();
    images.push({source:img.src,file:path.resolve(file),width:m.width,height:m.height,format:m.format});
  }
  result.push({id,url:p.url,title:p.name,vendor:p.brand,options:p.volumes,images});
}
await fs.writeFile(path.join(out,'candidatos.json'),JSON.stringify(result,null,2));
const seed=JSON.parse(await fs.readFile('data/seed.json','utf8'));
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1440,height:1000}});
for(let start=0;start<result.length;start+=4){
  const tiles=[];
  for(const r of result.slice(start,start+4).filter(r=>!r.error)){
    const product=seed.products.find(p=>p.id===r.id);
    const photos=[{file:path.join('public',product.image_path),label:'Catálogo atual'},...r.images.map((i,n)=>({...i,label:`Fonte ${n+1}`}))];
    for(const p of photos){
      const b=await fs.readFile(p.file),m=await sharp(b).metadata();
      tiles.push(`<article><img src="data:image/${m.format==='jpg'?'jpeg':m.format};base64,${b.toString('base64')}"><p>${r.id} · ${p.label} · ${m.width}×${m.height}</p></article>`);
    }
  }
  await page.setContent(`<style>body{background:#F8F8F6;color:#1E2023;font:16px Arial;margin:24px}main{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}article{background:white;padding:12px}img{width:100%;height:260px;object-fit:contain}</style><h1>Lote2 · catálogo / fonte1 / fonte2</h1><main>${tiles.join('')}</main>`);
  await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
  await page.screenshot({path:path.join(out,`confronto-${start/4+1}.png`),fullPage:true});
}
await browser.close();
