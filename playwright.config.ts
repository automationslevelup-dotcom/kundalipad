import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: "http://localhost:3100",
    // Optional: point at an already installed Chromium.
    launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH || undefined },
  },
  webServer: {
    command: "npm run build && npx next start -p 3100",
    url: "http://localhost:3100/api/health",
    timeout: 240_000,
    env: { ALLOW_FILE_DB: "true", DATA_DIR: ".data/e2e", MONGODB_URI: "", RESEND_API_KEY: "" },
  },
});
