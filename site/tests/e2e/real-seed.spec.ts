import { expect, test } from "@playwright/test";
import { forbiddenRegex } from "../fixtures/forbidden-names";

// Só roda com E2E_REAL_SEED=1 (build com data/seed.json).
test("seed real: hero Yara, vitrine cheia, sem grife e sem rolagem horizontal", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator("[data-hero-stage]")).toContainText("Yara");
    await expect(page.locator("[data-product-card]")).toHaveCount(8);
    await expect(page.locator("#scooters")).toContainText("Chegando em breve");
    await expect(page.locator("[data-featured] h2")).not.toContainText("Yara,");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(await page.locator("body").innerText()).not.toMatch(forbiddenRegex());
  }
});
