import { defineConfig, devices } from "@playwright/test";

// Build com o seed de teste (tests/fixtures/seed.e2e.json), que cobre os casos de borda.
// O seed real roda em playwright.seed.config.ts (npm run test:e2e:seed).
export default defineConfig({
  testDir: "tests/e2e",
  testIgnore: /real-seed\.spec\.ts/,
  use: { baseURL: "http://localhost:3000" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "npm run build && npm run start",
    url: "http://localhost:3000",
    // Supabase vazio de propósito: o .env.local da máquina não pode trocar a fixture pelo banco real.
    env: { SEED_PATH: "tests/fixtures/seed.e2e.json", NEXT_PUBLIC_SUPABASE_URL: "", NEXT_PUBLIC_SUPABASE_ANON_KEY: "", SITE_ANALYTICS_ENABLED: "true" },
    // A fixture acompanha o processo de teste; a home usa SSR com nonce.
    // Cada rodada sobe seu servidor para não testar outro catálogo por engano.
    reuseExistingServer: false,
    timeout: 240_000,
  },
});
