// Inventário e pranchas de revisão; não altera imagens ou dados comerciais.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';
import { chromium } from '@playwright/test';

const root = path.resolve('..');
const out = path.join(root, 'para-o-gpt/retorno/revisao-imagens');
await fs.mkdir(out, { recursive: true });
const seed = JSON.parse(await fs.readFile('data/seed.json', 'utf8'));
const manifest = JSON.parse(await fs.readFile('public/brand/manifest.json', 'utf8'));
const gallery = JSON.parse(await fs.readFile('data/product-galleries.json', 'utf8'));
const rows = [];
for (const p of seed.products) {
  const file = p.image_path;
  let meta = {}, hash = null, bytes = 0;
  if (file) {
    const buffer = await fs.readFile(path.join('public', file));
    meta = await sharp(buffer).metadata();
    hash = crypto.createHash('sha256').update(buffer).digest('hex');
    bytes = buffer.length;
  }
  const source = manifest.find(m => '/brand/' + m.file === file);
  rows.push({ id: p.id, name: p.name || p.code, line: p.line, file,
    width: meta.width ?? null, height: meta.height ?? null, bytes, sha256: hash,
    alpha: meta.hasAlpha ?? false,
    source: source?.source ?? 'Catálogo fornecido; arquivo extraído',
    review: !file ? 'sem foto' : p.line !== 'arabe_100' ? 'arte de catálogo; embalagem física não confirmada' : file.startsWith('/brand/') ? 'fonte externa identificada; direitos pendentes' : 'revisar foto/arte original e correspondência',
  });
}
await fs.writeFile(path.join(out, 'inventario-produtos.json'), JSON.stringify(rows, null, 2));
const esc = s => String(s ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
await fs.writeFile(path.join(out, 'inventario-produtos.csv'), '\uFEFF' + ['id;nome;linha;arquivo;largura;altura;bytes;revisao', ...rows.map(r => [r.id,r.name,r.line,r.file,r.width,r.height,r.bytes,r.review].map(v => '"'+String(v??'').replaceAll('"','""')+'"').join(';'))].join('\n'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
for (let i=0; i<rows.length; i+=12) {
  const batch = rows.slice(i,i+12);
  const html = `<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;padding:24px;background:#F8F8F6;color:#1E2023;font:14px Arial}h1{font-size:24px}main{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}article{background:white;padding:12px;border:1px solid #ddd}img{width:100%;height:230px;object-fit:contain;background:#f8f8f6}b{display:block;margin:8px 0}small{display:block;font-size:11px;line-height:1.4}</style><h1>Royal Imports · inventário ${i+1}–${Math.min(i+12,rows.length)} / ${rows.length}</h1><main>${batch.map(r=>`<article>${r.file?`<img src="http://localhost:3100${esc(r.file)}">`:'<div style="height:230px">Sem foto</div>'}<b>${esc(r.id)}</b><small>${esc(r.width)} × ${esc(r.height)} · ${esc(r.review)}</small></article>`).join('')}</main>`;
  await fs.writeFile(path.join(out, `contato-${i/12+1}.html`),html);
  await page.setContent(html);
  await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
  await page.screenshot({path:path.join(out,`contato-${i/12+1}.png`),fullPage:true});
}
const editorials = manifest.filter(m => !m.file.startsWith('king-') && !m.file.startsWith('products/') && m.file !== 'yara-studio.webp');
await page.setContent(`<style>body{font:16px Arial;background:#F8F8F6;padding:24px}main{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}img{width:100%;height:260px;object-fit:contain}article{background:white;padding:16px}</style><h1>Royal · imagens editoriais e identidade</h1><main>${editorials.map(m=>`<article><img src="http://localhost:3100/brand/${esc(m.file)}"><p>${esc(m.file)}</p><small>${esc(m.origin)}</small></article>`).join('')}</main>`);
await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
await page.screenshot({path:path.join(out,'editoriais.png'),fullPage:true});
await fs.writeFile(path.join(out,'resumo.json'),JSON.stringify({products:rows.length,withImage:rows.filter(r=>r.file).length,withoutImage:rows.filter(r=>!r.file).map(r=>r.id),lines:Object.fromEntries([...new Set(rows.map(r=>r.line))].map(l=>[l,rows.filter(r=>r.line===l).length])),below800:rows.filter(r=>r.file && Math.min(r.width,r.height)<800).map(r=>r.id),manifestEntries:manifest.length,gallery},null,2));
async function walk(dir) {
  return (await Promise.all((await fs.readdir(dir,{withFileTypes:true})).map(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]))).flat();
}
const codeFiles = [...await walk('components'), ...await walk('app')].filter(f=>/\.(tsx|css)$/.test(f));
const code = await Promise.all(codeFiles.map(async f=>[f,await fs.readFile(f,'utf8')]));
const assets = [];
for (const f of (await walk('public')).filter(f=>/\.(png|jpe?g|webp|svg|avif|ico)$/i.test(f))) {
  const url = '/' + path.relative('public',f).replaceAll('\\','/');
  const buffer = await fs.readFile(f);
  const meta = await sharp(buffer).metadata().catch(()=>({}));
  assets.push({file:url,width:meta.width??null,height:meta.height??null,bytes:buffer.length,
    products:rows.filter(r=>r.file===url).map(r=>r.id),
    galleries:Object.entries(gallery).filter(([,photos])=>photos.some(p=>p.src===url)).map(([id])=>id),
    staticReferences:code.filter(([,s])=>s.includes(url)).map(([f])=>f.replaceAll('\\','/')),
    sha256:crypto.createHash('sha256').update(buffer).digest('hex')});
}
await fs.writeFile(path.join(out,'inventario-public.json'),JSON.stringify(assets,null,2));
const action = r => !r.file ? 'Obter foto física; manter fallback sem frasco inventado' : r.line !== 'arabe_100' ? 'Confirmar embalagem 25 ml e substituir arte por foto física' : r.file.startsWith('/brand/') ? 'Manter referência; conferir direito de uso e padronizar apresentação' : 'Buscar fonte fiel de maior resolução; substituir cenário heterogêneo';
const md = `# Inventário visual Royal Imports · 23/11/2026\n\nGerado por site/tests/image-review.mjs a partir do seed e dos arquivos locais. Revisão visual das cinco pranchas de produtos, duas de arquivos substituídos e prancha editorial. As classificações descrevem a evidência disponível; não certificam autoria, licença ou autenticidade comercial.\n\n${rows.length} produtos, ${rows.filter(r=>r.file).length} com imagem e ${rows.filter(r=>!r.file).length} sem foto. O inventário técnico não certifica a embalagem física nem o direito de uso.\n\n## Por produto\n\n| ID | Arquivo | Pixels | Ação |\n|---|---|---|---|\n${rows.map(r=>`| ${r.id} | ${r.file??'sem imagem'} | ${r.width?`${r.width}×${r.height}`:'—'} | ${action(r)} |`).join('\n')}\n\n## Arquivos públicos\n\n${assets.length} arquivos raster/vetor em public. ${assets.filter(a=>a.products.length||a.galleries.length||a.staticReferences.length).length} têm referência no seed, galeria ou código estático. A ausência de referência nesta varredura não autoriza exclusão: conferir importação dinâmica e fallback do extrator. O ícone de metadados app/icon.svg fica fora de public e usa o mesmo brasão provisório.\n\n| Arquivo | Pixels | Uso detectado |\n|---|---|---|\n${assets.map(a=>`| ${a.file} | ${a.width??'—'}×${a.height??'—'} | ${[...a.products,...a.galleries,...a.staticReferences].join(', ')||'sem referência atual detectada'} |`).join('\n')}\n\nJSON/CSV, hashes, dimensões e capturas estão em para-o-gpt/retorno/revisao-imagens/. O CSV contém os 55 produtos; o JSON inventario-public contém os ${assets.length} arquivos públicos desta revisão.\n`;
await fs.mkdir(path.join(root,'docs/design'),{recursive:true});
await fs.writeFile(path.join(root,'docs/design/2026-11-23-inventario-imagens-atual.md'),md);
const superseded = assets.filter(a=>a.file.startsWith('/catalog/') && !a.products.length);
for (let i=0;i<superseded.length;i+=12) {
  await page.setContent(`<style>body{font:14px Arial;padding:24px;background:#F8F8F6}main{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}article{background:white;padding:12px}img{width:100%;height:220px;object-fit:contain}</style><h1>Arquivos substituídos, ainda em public · lote ${i/12+1}</h1><main>${superseded.slice(i,i+12).map(a=>`<article><img src="http://localhost:3100${a.file}"><p>${esc(a.file)}</p><small>${a.width} × ${a.height}</small></article>`).join('')}</main>`);
  await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
  await page.screenshot({path:path.join(out,`substituidos-${i/12+1}.png`),fullPage:true});
}
const pilots = ['yara','yara-moi','asad-bourbon','khamrah','eclaire','hawas-kobra'].map(id=>seed.products.find(p=>p.id===id));
const board = `<!doctype html><meta charset="utf-8"><title>Royal · estudo de padrão fotográfico</title><style>*{box-sizing:border-box}body{margin:0;background:#F8F8F6;color:#1E2023;font:16px Arial}header{padding:28px 40px;border-bottom:1px solid #d9d8d3;display:flex;justify-content:space-between;align-items:center}header b{font:28px Georgia;letter-spacing:4px}header span{font-size:13px}main{padding:32px 40px;display:grid;grid-template-columns:repeat(3,1fr);gap:24px}article{border-bottom:1px solid #d9d8d3;padding-bottom:20px}figure{margin:0;height:335px;background:#f7f7f7;display:flex;align-items:center;justify-content:center;overflow:hidden}img{object-fit:contain;width:100%;height:100%}article:first-child img{height:290px;width:148px}h2{font-size:24px;font-weight:500;margin:6px 0 0}p{font-size:12px;margin:18px 0 0;color:#666;letter-spacing:1px}footer{padding:12px 40px 28px;font-size:13px;color:#666}</style><header><b>ROYAL IMPORTS</b><span>Estudo de enquadramento · fotos originais preservadas</span></header><main>${pilots.map(p=>`<article><figure><img src="http://localhost:3100${p.image_path}" alt="${esc(p.name)}"></figure><p>${esc(p.brand)}</p><h2>${esc(p.name)}</h2></article>`).join('')}</main><footer>Estudo para o front-end. Fontes e fundos originais ainda variam; recorte fino, escala óptica e direitos de uso precisam de validação antes dos arquivos finais.</footer>`;
await fs.writeFile(path.join(out,'prancha-padrao.html'),board);
await page.setViewportSize({width:1440,height:1080});
await page.setContent(board);
await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
await page.screenshot({path:path.join(out,'prancha-padrao.png'),fullPage:true});
const rendered = [];
for (const width of [390,1440]) {
  const live = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  await live.goto('http://localhost:3100',{waitUntil:'networkidle'});
  for (const line of ['arabe_100','arabic_25','brand_25']) {
    await live.locator(`#tab-${line}`).click();
    const more = live.getByRole('button',{name:/^Ver mais/});
    for (let i=0;i<10 && await more.isVisible();i++) await more.click();
    for (let y=0;y<await live.evaluate(()=>document.body.scrollHeight);y+=600) {
      await live.evaluate(top=>window.scrollTo(0,top),y);
      await live.waitForTimeout(50);
    }
    await live.waitForLoadState('networkidle');
    const panel = live.getByRole('tabpanel');
    await panel.screenshot({path:path.join(out,`catalogo-${line}-${width}.png`)});
    rendered.push({width,line,overflow:await live.evaluate(()=>document.documentElement.scrollWidth>innerWidth),images:await panel.locator('img').evaluateAll(imgs=>imgs.map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0})))});
  }
  await live.close();
}
await fs.writeFile(path.join(out,'verificacao-renderizacao.json'),JSON.stringify(rendered,null,2));
await browser.close();
console.log(JSON.stringify({out,products:rows.length,withImage:rows.filter(r=>r.file).length}));
