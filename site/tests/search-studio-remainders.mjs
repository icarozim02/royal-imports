import fs from 'node:fs/promises';
const out='../para-o-gpt/retorno/revisao-imagens/lote2';
await fs.mkdir(out,{recursive:true});
const results=[];
for(const query of ['B.A.D','Ameerat','Tiara','Attar','Vulcan']){
  const file=`${out}/busca-${query.replaceAll('.','')}.html`;
  let html=await fs.readFile(file,'utf8').catch(e=>{if(e.code!=='ENOENT')throw e;return null;});
  const url='https://www.thekingofparfums.com.br/search/?q='+encodeURIComponent(query);
  if(!html){const response=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!response.ok)throw new Error(`HTTP ${response.status}`);html=await response.text();await fs.writeFile(file,html);}
  const start=html.match(/products:\s*\[/);
  let products=[];
  if(start){
    const from=start.index+start[0].length-1;
    // SDK array ends before the next object key; JSON scan respects quoted strings.
    let depth=0,quoted=false,escaped=false,end=from;
    for(;end<html.length;end++){const c=html[end];if(quoted){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"')quoted=false;}else if(c==='"')quoted=true;else if(c==='[')depth++;else if(c===']'&&!--depth){end++;break;}}
    products=JSON.parse(html.slice(from,end));
  }
  const matches=products.filter(p=>new RegExp(query==='B.A.D'?'b[. ]*a[. ]*d':query,'i').test(p.name.pt));
  const rows=matches.map(p=>({name:p.name.pt,brand:p.brand,url:p.canonical_url,volumes:[...new Set(p.variants.flatMap(v=>v.options.filter(o=>/volume|tamanho/i.test(o.name)).map(o=>o.value)))],images:p.images.slice(0,2)}));
  results.push({query,url,matches:rows});
  console.log(query,JSON.stringify(rows.map(({images,...p})=>({...p,images:images.length}))));
}
await fs.writeFile(`${out}/buscas-complementares.json`,JSON.stringify(results,null,2));
