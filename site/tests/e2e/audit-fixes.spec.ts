import { expect, test } from "@playwright/test";

test("category choice precedes catalog products without a duplicate highlights rail", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("list", { name: "Perfumes em foco" })).toHaveCount(0);
  const positions = await page.evaluate(() => [document.querySelector('[role="tablist"]')!.getBoundingClientRect().top, document.querySelector('[data-product-card]')!.getBoundingClientRect().top]);
  expect(positions[0]).toBeLessThan(positions[1]);
});

// Piso de leitura no celular: nada que a pessoa precise ler abaixo de 11 px.
test("no celular, cabeçalho, hero e coleções não têm texto abaixo de 11 px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const tiny = await page.evaluate(() => {
    const scopes = [document.querySelector("header"), document.querySelector("#topo"), document.querySelector('[role="tablist"]')];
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
