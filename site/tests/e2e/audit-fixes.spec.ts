import { expect, test } from "@playwright/test";

test("o trilho de destaques não repete o perfume do hero", async ({ page }) => {
  await page.goto("/");
  const hero = (await page.locator(".hero-product-label .font-wide").textContent())!.trim();
  const rail = page.getByRole("list", { name: "Perfumes em foco" });
  await expect(rail.getByRole("listitem").first()).toBeVisible();
  const names = await rail.locator(".highlight-description .font-wide").allTextContents();
  expect(names.map((n) => n.trim())).not.toContain(hero);
});

// Piso de leitura no celular: nada que a pessoa precise ler abaixo de 11 px.
test("no celular, cabeçalho, hero e coleções não têm texto abaixo de 11 px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const tiny = await page.evaluate(() => {
    const scopes = [document.querySelector("header"), document.querySelector("#topo"), document.querySelector('[aria-labelledby="colecoes-title"]')];
    const out: string[] = [];
    for (const scope of scopes) {
      if (!scope) continue;
      const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const el = n.parentElement!;
        const text = n.textContent!.trim();
        if (!text || el.closest('[aria-hidden="true"], .sr-only')) continue;
        const style = getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden") continue;
        const size = parseFloat(style.fontSize);
        if (size < 11) out.push(`${size}px "${text.slice(0, 30)}"`);
      }
    }
    return out;
  });
  expect(tiny).toEqual([]);
});
