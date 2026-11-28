import { expect, test } from "@playwright/test";

test("sem modelos cadastrados, oferece busca sob consulta sem prometer estoque", async ({ page }) => {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/scooters");
    await expect(page.locator("[data-mobility-categories]")).toContainText("Scooters com banco");
    await expect(page.locator("[data-mobility-categories]")).toContainText("Ciclomotores");
    const category = page.locator("[data-mobility-categories]").getByRole("link", { name: /Buscar opções de Ciclomotores/ });
    expect(decodeURIComponent((await category.getAttribute("href"))!)).toContain("Ciclomotores");
    await expect(page.locator("#scooters")).toContainText("Modelos em curadoria");
    const search = page.locator('a[data-wa-section="busca-modelo"]').first();
    await expect(search).toHaveText(/Pedir busca de modelo/);
    expect(decodeURIComponent((await search.getAttribute("href"))!)).toContain("nome ou link do modelo");
    await expect(page.locator("[data-mobility-process]")).toContainText("Valor final e prazo");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
