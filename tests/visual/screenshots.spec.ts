import fs from "node:fs";
import path from "node:path";
import { test } from "@playwright/test";
import { loadAllImages } from "../helpers";

/** Review-captures (geen regressiebaselines): ITERATION=02 npm run test:visual → artifacts/screenshots/iteration-02/ */
const OUT = path.join("artifacts", "screenshots", `iteration-${(process.env.ITERATION ?? "01").padStart(2, "0")}`);
fs.mkdirSync(OUT, { recursive: true });

const shots: [string, number, number][] = [
  ["/", 1920, 1080], ["/", 1568, 1003], ["/", 1280, 800], ["/", 1024, 768], ["/", 768, 1024], ["/", 390, 844], ["/", 320, 640],
  ...["/verblijven?eiland=banda&reizigers=2", "/vervoer", "/eilanden", "/eilanden/banda", "/journal/molukse-keuken", "/favorieten", "/over-ons", "/contact"].flatMap(
    (p) => [[p, 1440, 900], [p, 390, 844]] as [string, number, number][],
  ),
];

for (const [url, width, height] of shots) {
  test(`${url} ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(url);
    await loadAllImages(page);
    const name = `${url.split("?")[0]!.replace(/\//g, "_").replace(/^_/, "") || "home"}-${width}`;
    await page.screenshot({ path: path.join(OUT, `${name}-fold.png`) });
    await page.screenshot({ path: path.join(OUT, `${name}-full.png`), fullPage: true });
  });
}
