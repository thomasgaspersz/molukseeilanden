import { defineConfig, devices } from "@playwright/test";

/**
 * Standaard draaien de tests tegen de Cloudflare-preview (workerd via `opennextjs-cloudflare preview`,
 * poort 8787). Voor snelle ontwerpiteraties: PW_SERVER=dev → `next dev` op poort 3000.
 * Met BASE_URL test je een al draaiende omgeving (de webserver wordt dan niet gestart).
 */
const dev = process.env.PW_SERVER === "dev";
const port = dev ? 3000 : 8787;
const baseURL = process.env.BASE_URL ?? `http://localhost:${port}`;

export default defineConfig({
  testDir: "./tests",
  outputDir: "./test-results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // De lokale workerd-preview verwerkt verzoeken grotendeels serieel; te veel parallelle browsers geven time-outs.
  workers: process.env.CI ? 2 : 3,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
    ["json", { outputFile: "artifacts/reports/playwright-results.json" }],
  ],
  use: {
    baseURL,
    locale: "nl-NL",
    timezoneId: "Europe/Amsterdam",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium", testDir: "./tests/e2e", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "firefox", testDir: "./tests/e2e", use: { ...devices["Desktop Firefox"], viewport: { width: 1440, height: 900 } } },
    { name: "webkit", testDir: "./tests/e2e", use: { ...devices["Desktop Safari"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", testDir: "./tests/e2e", use: { ...devices["iPhone 13"], browserName: "chromium" } },
    { name: "accessibility", testDir: "./tests/accessibility", use: { ...devices["Desktop Chrome"] } },
    { name: "visual", testDir: "./tests/visual", use: { ...devices["Desktop Chrome"], reducedMotion: "reduce" } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: dev ? "npm run dev" : "npm run preview:serve",
        url: `${baseURL}/`,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
        stdout: "ignore",
        stderr: "pipe",
      },
});
