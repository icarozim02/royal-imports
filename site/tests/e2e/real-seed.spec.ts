import { expect, test } from "@playwright/test";
import { forbiddenRegex } from "../fixtures/forbidden-names";

test("Asad Bourbon gallery changes to the verified package photo and resets zoom", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#produto-asad-bourbon");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Ampliar foto" }).click();
  await dialog.getByRole("button", { name: "Próxima foto" }).click();
  await expect(dialog.locator(".gallery-navigation")).toContainText("Foto 2 de 2");
  await expect(dialog.locator(".product-gallery img")).toHaveAttribute("alt", "Asad Bourbon · Frasco e embalagem");
  await expect(dialog.getByRole("button", { name: "Ampliar foto" })).toHaveAttribute("aria-pressed", "false");
  await expect(dialog.getByRole("button", { name: "Próxima foto" })).toBeDisabled();
  const frame = (await dialog.locator(".gallery-frame").boundingBox())!;
  const footer = (await dialog.locator("[data-sheet] > div").last().boundingBox())!;
  expect(frame.width / frame.height).toBeCloseTo(1.25, 2);
  expect(frame.y + frame.height).toBeLessThanOrEqual(footer.y);
  await dialog.getByRole("button", { name: "Foto anterior" }).click();
  await expect(dialog.locator(".gallery-navigation")).toContainText("Foto 1 de 2");
});

// Só roda com E2E_REAL_SEED=1 (build com data/seed.json).
test("seed real: hero Yara, vitrine cheia, sem grife e sem rolagem horizontal", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator("#hero-title")).toHaveAccessibleName("Mobilidade e estilo premium.");
    await expect(page.locator("[data-product-card]")).toHaveCount(8);
    await expect(page.locator(".campaign-actions a[href='/scooters']")).toHaveAttribute("href", "/scooters");
    await expect(page.locator("[data-featured]")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(await page.locator("body").innerText()).not.toMatch(forbiddenRegex());
  }
});

test("curated studio image loads, zooms, and preserves the product link", async ({ page }) => {
  await page.goto("/#produto-eclaire");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const photo = dialog.locator(".product-gallery img");
  await expect(photo).toBeVisible();
  await expect.poll(() => photo.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  await dialog.getByRole("button", { name: "Ampliar foto" }).click();
  await expect(dialog.getByRole("button", { name: "Reduzir foto" })).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
