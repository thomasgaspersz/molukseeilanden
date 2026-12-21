import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { routes } from "../routes";

async function check(page: Page) {
  // Een logo is uitgezonderd van de WCAG-contrasteis (1.4.3, logotypes); de link zelf heeft een aria-label.
  const { violations } = await new AxeBuilder({ page }).exclude("[data-logotype]").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
}

for (const path of routes) {
  test(`axe ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await check(page);
  });
}

test("axe mobiel: home, open menu en zoekresultaten", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await check(page);
  await page.getByRole("button", { name: /Wanneer/ }).click();
  await check(page);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Menu openen" }).click();
  await check(page);
  await page.goto("/verblijven?eiland=banda&reizigers=3");
  await check(page);
});
