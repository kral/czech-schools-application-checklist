import { defineConfig, devices } from "@playwright/test";

const PORT = 4190;
// Lokálně lze použít systémový Chrome: PW_CHROMIUM_PATH=/usr/bin/google-chrome npm run e2e
const executablePath = process.env["PW_CHROMIUM_PATH"];

export default defineConfig({
  testDir: "e2e",
  forbidOnly: Boolean(process.env["CI"]),
  retries: 0,
  reporter: process.env["CI"] ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    ...devices["Desktop Chrome"],
    ...(executablePath === undefined ? {} : { launchOptions: { executablePath } }),
  },
  webServer: {
    command: `npx vite build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
