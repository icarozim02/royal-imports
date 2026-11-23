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
    env: { SEED_PATH: "tests/fixtures/seed.e2e.json" },
    // A página é estática: o seed entra no build. Reaproveitar um servidor já aberto
    // poderia testar o seed errado, então cada rodada sobe o seu.
    reuseExistingServer: false,
    timeout: 240_000,
  },
});
