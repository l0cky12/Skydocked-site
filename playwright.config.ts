import { defineConfig } from "@playwright/test";
const port = process.env.SAMPLE_RELEASE ? 3222 : 3220;
const baseURL = process.env.SITE_URL || `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  timeout: 60000,
  workers: 2,
  use: {
    baseURL,
    launchOptions: { chromiumSandbox: true },
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
  },
  webServer: process.env.SITE_URL
    ? undefined
    : { command: `npm run start -- --hostname 127.0.0.1 --port ${port}`, url: baseURL },
});
