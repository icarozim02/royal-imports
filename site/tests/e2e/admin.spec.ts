import { expect, test } from "@playwright/test";

// Os e2e rodam com o catálogo de teste (sem Supabase): o painel avisa que está desligado,
// nunca é indexado e não vaza nada do banco.
test("painel sem banco avisa que está desligado e fica fora do Google", async ({ page }) => {
  for (const path of ["/admin", "/admin/entrar", "/admin/config"]) {
    await page.goto(path);
    await expect(page.getByText(/Painel desligado/)).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});

test("painel não inicializa o movimento da vitrine", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.getByText(/Painel desligado/)).toBeVisible();
  await expect(page.locator("html")).not.toHaveClass(/motion-ok/);
  await expect(page.locator("html")).not.toHaveAttribute("data-motion-ready", "");
});
