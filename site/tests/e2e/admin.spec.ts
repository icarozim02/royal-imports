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
