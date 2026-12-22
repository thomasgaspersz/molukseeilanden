import { expect, test } from "@playwright/test";
import { mainNav } from "../../src/lib/site";
import { indexed, routes } from "../routes";

test("hoofdmenu", async ({ page, isMobile }) => {
  await page.goto("/");
  for (const item of mainNav) {
    if (isMobile) await page.getByRole("button", { name: "Menu openen" }).click();
    const nav = page.getByRole("navigation", { name: isMobile ? "Mobiel menu" : "Hoofdmenu" });
    await nav.getByRole("link", { name: item.label }).click();
    await expect(page).toHaveURL(new RegExp(`${item.href}$`));
    if (isMobile) await expect(nav).toBeHidden();
  }
});

test("mobiel menu sluit met Escape en geeft focus terug", async ({ page, isMobile }) => {
  test.skip(!isMobile, "alleen mobiel");
  await page.goto("/");
  await page.getByRole("button", { name: "Menu openen" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobiel menu" })).toBeHidden();
  await expect(page.getByRole("button", { name: "Menu openen" })).toBeFocused();
});

test("zoeken: eiland, data en reizigers komen mee naar de resultaten", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("combobox", { name: "Waarheen?" }).click();
  await page.getByRole("option", { name: /Banda-eilanden/ }).click();
  await page.getByRole("button", { name: /Wanneer/ }).click();
  await page.getByLabel("Vertrek").fill("2027-10-04");
  await page.getByLabel("Terug").fill("2027-10-18");
  await page.getByRole("button", { name: "Klaar" }).click();
  await expect(page.getByRole("button", { name: /4 okt/ })).toBeFocused();
  await page.getByRole("combobox", { name: "Met wie?" }).click();
  await page.getByRole("option", { name: "4 reizigers" }).click();
  await page.getByRole("button", { name: "Let’s go" }).click();
  await expect(page).toHaveURL(/\/verblijven\?eiland=banda&van=2027-10-04&tot=2027-10-18&reizigers=4/);
  await expect(page.getByRole("status")).toContainText("Banda-eilanden · 4 oktober 2027 – 18 oktober 2027 · 4 reizigers");
  await expect(page.getByRole("heading", { name: "Paalbungalow" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Homestay" })).toBeVisible();
});

test("keuzelijst werkt met het toetsenbord", async ({ page }) => {
  await page.goto("/");
  const box = page.getByRole("combobox", { name: "Waarheen?" });
  await box.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(box).toBeFocused();
  await page.keyboard.press("k");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(box).toContainText("Saparua & Lease");
  await expect(page.getByRole("listbox")).toBeHidden();
});

test("zoektabs sturen naar de juiste pagina", async ({ page }) => {
  for (const [tab, url, heading] of [
    ["Villa’s", /\/verblijven\?type=villa/, "Een huis voor jullie samen"],
    ["Scooters", /\/vervoer\?type=scooter/, "Scooter"],
    ["Experiences", /\/experiences\?/, "Eilandhoppen"],
  ] as const) {
    await page.goto("/");
    await page.getByRole("group", { name: "Wat zoek je?" }).getByText(tab).click();
    await page.getByRole("button", { name: "Let’s go" }).click();
    await expect(page).toHaveURL(url);
    await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible();
  }
});

test("leeg zoekresultaat en foute parameters geven een nette pagina", async ({ page }) => {
  await page.goto("/verblijven?type=villa&eiland=morotai");
  await expect(page.getByRole("status")).toContainText("nog geen idee op Morotai");
  await page.getByRole("status").getByRole("link", { name: "Bekijk alles" }).click();
  await expect(page.getByRole("heading", { name: "Homestay" })).toBeVisible();
  await page.goto("/verblijven?eiland=onzin&van=2027-99-99&reizigers=-4");
  await expect(page.getByRole("heading", { name: "Homestay" })).toBeVisible();
});

test("favorieten blijven bewaard na herladen", async ({ page }) => {
  await page.goto("/eilanden");
  await page.getByRole("button", { name: "Seram bewaren als favoriet" }).click();
  await page.goto("/favorieten");
  await page.reload();
  await expect(page.getByRole("main").getByRole("link", { name: "Seram" })).toBeVisible();
  await page.getByRole("button", { name: "Seram bewaren als favoriet" }).click();
  await expect(page.getByRole("heading", { name: "Nog niets bewaard." })).toBeVisible();
});

test("alle interne links werken", async ({ request }) => {
  test.slow(); // haalt elke pagina en elke link op; groeit mee met het aantal artikelen
  const hrefs = new Set<string>();
  for (const path of routes) {
    const html = await (await request.get(path)).text();
    for (const m of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#]*)/g)) hrefs.add(m[1]!.replace(/&amp;/g, "&"));
  }
  const broken: string[] = [];
  for (const href of hrefs) {
    const res = await request.get(href);
    if (res.status() >= 400) broken.push(`${res.status()} ${href}`);
  }
  expect(broken).toEqual([]);
  expect(hrefs.size).toBeGreaterThan(20);
});

test("sitemap, robots, cache en noindex buiten productie", async ({ page, request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const p of indexed) expect(xml).toContain(`<loc>https://molukseeilanden.nl${p}</loc>`);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  expect((await request.get("/")).headers()["x-robots-tag"]).toContain("noindex");
  await page.goto("/");
  const src = await page.locator("main img").first().evaluate((i: HTMLImageElement) => new URL(i.currentSrc).pathname);
  if (process.env.PW_SERVER !== "dev") expect((await request.get(src)).headers()["cache-control"]).toContain("max-age=31536000");
});

test("www en malukuislands.nl verwijzen door naar molukseeilanden.nl", async ({ request }) => {
  for (const host of ["www.molukseeilanden.nl", "malukuislands.nl", "www.malukuislands.nl"]) {
    const res = await request.get("/eilanden/banda", { headers: { host }, maxRedirects: 0 });
    expect(res.status(), host).toBe(308);
    expect(res.headers().location, host).toBe("https://molukseeilanden.nl/eilanden/banda");
  }
});

test("geen horizontale overflow op 320 px en menuknop blijft bereikbaar", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of ["/", "/verblijven", "/eilanden/ternate-tidore", "/over-ons"]) {
    await page.goto(path);
    const wide = await page.evaluate(() => [...document.querySelectorAll("header *, .search *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).length);
    expect(wide, path).toBe(0);
    await expect(page.getByRole("button", { name: "Menu openen" })).toBeInViewport();
  }
});
