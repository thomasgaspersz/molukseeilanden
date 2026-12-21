import { expect, test } from "@playwright/test";
import { brokenImages, horizontalOverflow, loadAllImages, watchPage } from "../helpers";
import { routes } from "../routes";

for (const path of routes) {
  test(`route ${path} rendert zonder fouten`, async ({ page }) => {
    const problems = watchPage(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect((await page.locator('meta[name="description"]').getAttribute("content"))!.length).toBeGreaterThan(50);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://molukseeilanden.nl${path === "/" ? "" : path}`);
    await expect(page.locator('meta[property="og:image"]').first()).toBeAttached();
    const levels = await page.locator("main :is(h1,h2,h3,h4)").evaluateAll((hs) => hs.map((h) => Number(h.tagName[1])));
    levels.forEach((l, i) => i && expect(l - levels[i - 1]!, "overgeslagen kopniveau").toBeLessThanOrEqual(1));
    await loadAllImages(page);
    expect(await brokenImages(page)).toEqual([]);
    expect(await horizontalOverflow(page), "horizontale overflow").toBeLessThanOrEqual(0);
    expect(problems).toEqual([]);
  });
}

test("onbekende route geeft 404", async ({ page }) => {
  for (const p of ["/bestaat-niet", "/eilanden/atlantis"]) {
    expect((await page.goto(p))?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("gewaaid");
  }
});
