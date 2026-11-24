import { expect, test } from "@playwright/test";

test("category selection opens its catalog, not a product", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Seções" }).getByRole("link", { name: "Perfumes", exact: true }).click();
  const categories = page.getByRole("tablist", { name: "Categorias de perfumes" });
  await expect(categories.locator("img")).toHaveCount(0);
  await categories.getByRole("tab", { name: "Brand Collection" }).click();
  await expect(page.getByRole("tabpanel")).toHaveAccessibleName("Brand Collection");
  await expect(page.locator("[data-product-card]:not([data-line=brand_25])")).toHaveCount(0);
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.locator("[data-product-card] [data-open]").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(categories.getByRole("tab", { name: "Brand Collection" })).toHaveAttribute("aria-selected", "true");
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
  await expect(page.getByRole("tabpanel")).toHaveAccessibleName("Resultados em todas as categorias");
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

test("category keyboard navigation clears filters without opening a product", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Promoções", exact: true }).click();
  const first = page.getByRole("tab", { name: "Perfumes Árabes", exact: true });
  await first.focus();
  await expect(page.getByRole("tablist")).toHaveAttribute("aria-orientation", "horizontal");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Arabic Collection", exact: true })).toBeFocused();
  await expect(page.getByRole("button", { name: "Promoções", exact: true })).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("End");
  await expect(page.getByRole("tabpanel")).toHaveAccessibleName("Brand Collection");
  await page.keyboard.press("Home");
  await expect(first).toBeFocused();
  await expect(page.getByRole("dialog")).toBeHidden();
});
