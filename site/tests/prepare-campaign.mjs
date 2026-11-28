// Export only campaign assets already selected for a concrete component.
import fs from "node:fs/promises";
import sharp from "sharp";
import crypto from "node:crypto";
const root="../para-o-gpt/retorno/campanha-referencia-escolhida";
const ids=["hero-royal-desktop-v1","hero-royal-mobile-v1","hero-mobilidade-desktop-v1","hero-mobilidade-mobile-v1"];
const manifest=JSON.parse(await fs.readFile("public/brand/manifest.json","utf8"));
function record(entry){const index=manifest.findIndex(item=>item.id===entry.id);if(index<0)manifest.push(entry);else manifest[index]=entry;}
for(const id of ids){
 const source=`${root}/${id}.png`;
 const mobile=id.includes("mobile");
 const variants=[{width:mobile?941:1672,format:"webp",quality:85},...[...(mobile?[480,750,941]:[960,1280,1672])].map(width=>({width,format:"avif",quality:50}))];
 for(const variant of variants){
  const file=variant.format==="webp"?`${id}.webp`:`${id}-${variant.width}.avif`;
  const pipeline=sharp(source).resize({width:variant.width,withoutEnlargement:true});
  const bytes=variant.format==="webp"?await pipeline.webp({quality:variant.quality}).toBuffer():await pipeline.avif({quality:variant.quality,effort:6}).toBuffer();
  const m=await sharp(bytes).metadata();await fs.writeFile(`public/brand/${file}`,bytes);
  record({id:variant.format==="webp"?id:`${id}-${variant.width}-avif`,file,component:"Hero",width:m.width,height:m.height,bytes:bytes.length,origin:"Adaptação por IA da referência escolhida; exportação sem recorte",source:`para-o-gpt/retorno/campanha-referencia-escolhida/${id}.png`,status:"conceitual provisória; não representa estoque, modelo ou loja confirmada",format:variant.format,quality:variant.quality,sha256:crypto.createHash("sha256").update(bytes).digest("hex")});
  console.log(`${file}: ${bytes.length} bytes`);
 }
}
await fs.writeFile("public/brand/manifest.json",JSON.stringify(manifest,null,2)+"\n");
