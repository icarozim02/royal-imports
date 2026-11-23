import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const out = process.argv[2] ?? '../para-o-gpt/telas/imagens-lote1';
const requested = process.argv.slice(3);
const products = requested.length ? requested : ['yara','yara-moi','asad-bourbon','khamrah','eclaire','hawas-kobra'];
await fs.mkdir(out,{recursive:true});
const browser = await chromium.launch();
const checks = [];
for (const width of [360,390,768,1024,1440]) {
  const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  await page.goto('http://localhost:3100',{waitUntil:'networkidle'});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const cards = page.locator('[data-product-card]');
  for (const card of await cards.all()) {
    const photo = await card.locator('.product-photo').boundingBox();
    const notes = await card.locator('[data-card-strip]').boundingBox();
    if(photo&&notes) assert(notes.y >= photo.y + photo.height,'Notes overlap the photograph');
  }
  await page.screenshot({path:`${out}/fold-${width}.png`});
  if(width===390||width===1440) {
    await page.locator('#colecoes-title').locator('..').screenshot({path:`${out}/colecoes-${width}.png`});
    for(const id of products) {
      await page.goto(`http://localhost:3100/#produto-${id}`,{waitUntil:'networkidle'});
      const dialog = page.getByRole('dialog');
      await dialog.waitFor();
      await dialog.evaluate(async d=>{await Promise.all(d.getAnimations().map(a=>a.finished.catch(()=>{})));});
      const img = dialog.locator('.product-gallery img');
      await img.evaluate(i=>i.decode());
      const fit = await img.evaluate(i=>getComputedStyle(i).objectFit);
      assert.equal(fit,'contain');
      await dialog.screenshot({path:`${out}/detalhe-${id}-${width}.png`});
      const next=dialog.getByRole('button',{name:'Próxima foto'});
      if(await next.isVisible() && await next.isEnabled()) {
        await next.click();
        const packagePhoto=dialog.locator('.product-gallery img');
        await packagePhoto.evaluate(i=>i.decode());
        await dialog.locator('.gallery-frame').evaluate(async d=>{await Promise.all(d.getAnimations().map(a=>a.finished.catch(()=>{})));});
        assert.equal(await packagePhoto.evaluate(i=>getComputedStyle(i).objectFit),'contain');
        await dialog.screenshot({path:`${out}/embalagem-${id}-${width}.png`});
      }
    }
  }
  checks.push({width,overflow:false,notesOutsidePhoto:true});
  await page.close();
}
await browser.close();
await fs.writeFile(`${out}/verificacao-layout.json`,JSON.stringify(checks,null,2));
console.log(`5 widths without overflow or notes over photos; ${products.length*2} primary gallery captures with contain.`);
