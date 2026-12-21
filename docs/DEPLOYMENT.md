# Live zetten

Status op 21 december 2026: nog niet live. Beide domeinen staan bij Theory7, met de nameservers van Theory7 en zonder DNS-zone of mail.

1. Cloudflare: zones toevoegen voor molukseeilanden.nl en malukuislands.nl (Free).
2. Theory7: bij beide domeinen de nameservers vervangen door de twee die Cloudflare opgeeft.
3. `wrangler.jsonc`: het blok `routes` onder `env.production` aanzetten (vier hostnamen).
4. `npx opennextjs-cloudflare build && npx opennextjs-cloudflare deploy -- --env production`
5. E-mail: Email Routing en Email Sending aanzetten voor molukseeilanden.nl. `hallo@` doorsturen naar de inbox van de beheerder
   (adres bewust niet in deze repo; de ontvanger moet de verificatiemail van Cloudflare bevestigen). Daarna één testbericht sturen.
6. Controle: `https://molukseeilanden.nl` geeft 200 zonder `X-Robots-Tag`; www en malukuislands.nl geven 308 naar het hoofddomein.

Via GitHub: workflow **Deploy (productie)**, met secrets `CLOUDFLARE_API_TOKEN` en `CLOUDFLARE_ACCOUNT_ID`.
Terugdraaien: `npx wrangler rollback --env production`.
