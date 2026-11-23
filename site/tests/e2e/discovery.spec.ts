import { expect, test } from "@playwright/test";

test("collections use product imagery and open the matching catalog line", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Explore as coleções." });
  await expect(section.locator('.collection-photo img[src*="baunilha"], .collection-photo img[src*="bergamota"], .collection-photo img[src*="madeiras"]')).toHaveCount(0);
  await section.locator('a[href="#perfumes-brand_25"]').click();
  await expect(page.getByRole("tab", { name: /Brand Collection/ })).toHaveAttribute("aria-selected", "true");
});

test("header search opens the catalog input on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  await page.getByRole("link", { name: "Buscar perfumes" }).click();
  await expect(page.getByRole("searchbox")).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("global search finds a Brand code without requiring its tab first", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox").fill("423");
  const cards = page.locator("[data-product-card]");
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toHaveAttribute("data-line", "brand_25");
  await expect(page.getByRole("tabpanel")).toHaveAccessibleName("Resultados em todas as linhas");
});

test("search combines with filters, resets an empty result, and orders prices", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("[data-product-card]");
  await page.getByRole("searchbox", { name: "Encontrar perfume" }).fill("promo");
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("Promo Teste");
  await page.getByRole("searchbox").fill("não existe");
  await expect(cards).toHaveCount(0);
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(cards).toHaveCount(8);
  await page.getByLabel("Ordenar por").selectOption("price-up");
  await expect(cards.first()).toContainText("Promo Teste");
});

test("product link opens directly and unknown or hidden products never open", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-product-card] [data-open]").first().click();
  const hash = new URL(page.url()).hash;
  expect(hash).toMatch(/^#produto-/);
  await page.reload();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/#produto-does-not-exist");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("browser back closes the product and forward restores it", async ({ page }) => {
  await page.goto("/");
  const trigger = page.locator("[data-product-card] [data-open]").first();
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.goForward();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("highlight rail supports controls and reduced-motion navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const rail = page.getByRole("list", { name: "Perfumes em foco" });
  await page.getByRole("button", { name: "Próximos destaques" }).click();
  await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeGreaterThan(100);
  await rail.focus();
  await page.keyboard.press("ArrowLeft");
  await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBe(0);
});
