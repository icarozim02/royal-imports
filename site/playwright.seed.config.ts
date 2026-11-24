import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

// Fumaça com o seed real (data/seed.json): build sem SEED_PATH.
export default defineConfig({
  ...base,
  testIgnore: undefined,
  testMatch: /(smoke|real-seed)\.spec\.ts/,
  webServer: { ...base.webServer, env: { SEED_PATH: "", NEXT_PUBLIC_SUPABASE_URL: "", NEXT_PUBLIC_SUPABASE_ANON_KEY: "" } } as typeof base.webServer,
});
