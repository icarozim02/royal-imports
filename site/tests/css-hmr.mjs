// Verifies that editing the real CSS source updates the live development page.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';
const source='app/globals.css';
const token=`royal-${Date.now()}`;
const probe=`\nhtml { --royal-hmr-probe: "${token}"; }\n`;
const browser=await chromium.launch();
const page=await browser.newPage();
try{
  await page.goto(process.argv[2]??'http://localhost:3100',{waitUntil:'networkidle'});
  await fs.appendFile(source,probe);
  await page.waitForFunction(expected=>getComputedStyle(document.documentElement).getPropertyValue('--royal-hmr-probe').trim()===JSON.stringify(expected),token,{timeout:12000});
  assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--royal-hmr-probe').trim()),JSON.stringify(token));
  console.log('CSS source edit reached the browser without restarting the server.');
}finally{
  const current=await fs.readFile(source,'utf8');
  await fs.writeFile(source,current.replace(probe,''));
  await browser.close();
}
