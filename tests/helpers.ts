import type { Page } from "@playwright/test";

/** Verzamelt console-fouten, paginafouten en mislukte of foutieve eigen requests. */
export function watchPage(page: Page) {
  const problems: string[] = [];
  const origin = () => new URL(page.url() || "http://localhost").origin;
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const text = m.text();
    problems.push(`console: ${text}`);
  });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("response", (r) => {
    const url = new URL(r.url());
    if (url.origin === origin() && r.status() >= 400) problems.push(`HTTP ${r.status()}: ${url.pathname}`);
  });
  page.on("requestfailed", (r) => {
    const url = new URL(r.url());
    if (url.origin === origin() && !/net::ERR_ABORTED|NS_BINDING_ABORTED|cancelled/i.test(r.failure()?.errorText ?? "")) {
      problems.push(`requestfailed: ${url.pathname} ${r.failure()?.errorText}`);
    }
  });
  return problems;
}

/** Scrolt door de pagina zodat lazy-loaded beelden laden, en wacht daarna op alle beelden. */
export async function loadAllImages(page: Page) {
  await page.evaluate(async () => {
    for (const img of Array.from(document.images)) img.loading = "eager";
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
    await Promise.all(Array.from(document.images).map((img) => img.decode().catch(() => null)));
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete
          ? null
          : new Promise((r) => {
              img.addEventListener("load", r, { once: true });
              img.addEventListener("error", r, { once: true });
            }),
      ),
    );
  });
}

export async function brokenImages(page: Page) {
  return page.evaluate(() =>
    Array.from(document.images)

      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src),
  );
}

export async function horizontalOverflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}
