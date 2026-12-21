import { expect, test } from "@playwright/test";

// Deze tests versturen nooit een echte e-mail: ze testen validatie, de spamfilter en foutafhandeling.

test("contactformulier toont fouten per veld en zet de focus op het eerste foute veld", async ({ page }) => {
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Stuur een bericht" });
  await form.getByRole("button", { name: "Verstuur bericht" }).click();
  await expect(page.getByText("Vul je naam in.")).toBeVisible();
  await expect(page.getByText("Vul je e-mailadres in.")).toBeVisible();
  await expect(page.getByText("Schrijf je bericht.")).toBeVisible();
  await expect(page.getByLabel("Naam")).toBeFocused();
  await expect(page.getByLabel("Naam")).toHaveAttribute("aria-invalid", "true");

  await page.getByLabel("E-mailadres").fill("geen-adres");
  await form.getByRole("button", { name: "Verstuur bericht" }).click();
  await expect(page.getByText(/Vul een geldig e-mailadres in/)).toBeVisible();
});

test("API weigert ongeldige invoer en ander content-type", async ({ request }) => {
  const bad = await request.post("/api/contact", { data: { name: "", email: "x", topic: "Vraag over mijn reis", message: "kort" } });
  expect(bad.status()).toBe(422);
  const body = (await bad.json()) as { errors: Record<string, string> };
  expect(Object.keys(body.errors).sort()).toEqual(["email", "message", "name"]);

  const form = await request.post("/api/contact", { form: { name: "a" } });
  expect(form.status()).toBe(415);
});

test("API negeert spam stil (honeypot en te snel ingevuld) zonder te versturen", async ({ request }) => {
  const base = { name: "Test", email: "test@example.com", topic: "Vraag over mijn reis", message: "Dit is een testbericht." };
  const honeypot = await request.post("/api/contact", { data: { ...base, website: "https://spam.example", startedAt: 0 } });
  expect(honeypot.status()).toBe(200);
  const tooFast = await request.post("/api/contact", { data: { ...base, website: "", startedAt: Date.now() } });
  expect(tooFast.status()).toBe(200);
});

test("contactformulier verstuurt een geldig bericht en toont een bevestiging", async ({ page }) => {
  // De API is hier nagebootst, zodat er geen echte e-mail uitgaat.
  let sent: Record<string, unknown> = {};
  await page.route("**/api/contact", async (r) => {
    sent = r.request().postDataJSON() as Record<string, unknown>;
    await r.fulfill({ json: { ok: true } });
  });
  await page.goto("/contact");
  await page.getByLabel("Naam").fill("Test Reiziger");
  await page.getByLabel("E-mailadres").fill("test@example.com");
  await page.getByLabel("Bericht", { exact: true }).fill("Wanneer kan ik het beste naar Banda?");
  await page.getByRole("button", { name: "Verstuur bericht" }).click();
  await expect(page.getByText("Bedankt voor je bericht.")).toBeVisible();
  expect(sent).toMatchObject({ name: "Test Reiziger", topic: "Vraag over mijn reis", website: "" });
});
