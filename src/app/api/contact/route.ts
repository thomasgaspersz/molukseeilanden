import { getCloudflareContext } from "@opennextjs/cloudflare";
import { site } from "@/lib/site";
import { validateContact } from "@/lib/contact/schema";

/** Afzender: moet een adres op een domein met Email Routing zijn (zie wrangler.jsonc). */
const FROM = { email: "formulier@molukseeilanden.nl", name: "Molukseeilanden.nl contactformulier" };
/** Minimale invultijd; snellere inzendingen zijn vrijwel altijd bots. */
const MIN_FILL_MS = 3000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, error: "Ongeldig verzoek." }, 415);
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Ongeldig verzoek." }, 400);
  }

  const { data, errors } = validateContact(body);
  if (!data) return json({ ok: false, errors }, 422);

  // Spam: honeypot ingevuld of formulier te snel verstuurd. Doe alsof het gelukt is, zodat bots niets leren.
  if (data.website || Date.now() - data.startedAt < MIN_FILL_MS) return json({ ok: true });

  const { env } = await getCloudflareContext({ async: true });
  // Ontvanger: een bij Email Routing geverifieerd adres, als secret ingesteld zodat het niet in de repo staat.
  if (!env.EMAIL || !env.CONTACT_TO) {
    console.error("[contact] binding EMAIL of secret CONTACT_TO ontbreekt");
    return json({ ok: false, error: "Het formulier is tijdelijk niet beschikbaar. Mail ons direct op " + site.email + "." }, 503);
  }

  const text = [`Naam: ${data.name}`, `E-mail: ${data.email}`, `Onderwerp: ${data.topic}`, "", data.message].join("\n");
  const html = `<p><strong>Naam:</strong> ${escapeHtml(data.name)}<br><strong>E-mail:</strong> ${escapeHtml(data.email)}<br><strong>Onderwerp:</strong> ${escapeHtml(data.topic)}</p><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  try {
    await env.EMAIL.send({
      to: env.CONTACT_TO,
      from: FROM,
      replyTo: data.email,
      subject: `[Molukseeilanden.nl] ${data.topic} — ${data.name}`,
      text,
      html,
    });
  } catch (error) {
    const e = error as { code?: string; message?: string };
    console.error(`[contact] verzenden mislukt: ${e.code ?? "onbekend"} ${e.message ?? ""}`);
    return json({ ok: false, error: "Je bericht kon niet worden verstuurd. Probeer het later opnieuw of mail ons direct op " + site.email + "." }, 502);
  }
  return json({ ok: true });
}
