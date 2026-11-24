import { expect, test } from "@playwright/test";

// Sem modelos cadastrados: as duas linhas explicam a regra de CNH e o WhatsApp pede aviso.
test("scooters sem modelos explicam autopropelido e ciclomotor e pedem aviso no WhatsApp", async ({ page }) => {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/scooters");
    const lines = page.locator("[data-scooter-lines]");
    await expect(lines).toContainText("Sem CNH e sem placa");
    await expect(lines).toContainText("Resolução 996/2023");
    await expect(lines).toContainText("Com habilitação e placa");
    const notify = page.locator('#scooters a[data-wa-section="scooters"]');
    await expect(notify).toHaveText(/Quero ser avisado/);
    expect(decodeURIComponent((await notify.getAttribute("href"))!)).toContain("avisado");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
