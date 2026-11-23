// Capturas de tela da home (uso manual): node tests/shots.mjs [baseURL] [pasta]
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "test-results/shots";
const browser = await chromium.launch();
for (const width of [390, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: width < 800 ? 844 : 900 }, deviceScaleFactor: 1 });
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${out}/home-${width}-fold.png` });
  // Rola até o fim para as imagens lazy carregarem antes da captura inteira.
  for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 600) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(80);
  }
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `${out}/home-${width}-full.png`, fullPage: true });
  await page.locator("[data-product-card] [data-open]").first().click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/home-${width}-sheet.png` });
  await page.close();
}
await browser.close();
