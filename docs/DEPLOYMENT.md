# Live zetten

Live sinds 21 december 2026 op Cloudflare Workers (worker `molukseeilanden`).

- **Domeinen:** geregistreerd bij Theory7, nameservers `abby` en `apollo.ns.cloudflare.com`. De custom domains staan in
  `wrangler.jsonc` onder `env.production`; www en malukuislands.nl verwijzen met een 308 naar molukseeilanden.nl.
- **E-mail:** Email Routing stuurt hallo@molukseeilanden.nl door naar de beheerder. Het contactformulier verstuurt vanaf
  formulier@ naar het adres in het secret `CONTACT_TO`. Dat moet een geverifieerd Email Routing-adres zijn:
  `npx wrangler secret put CONTACT_TO --env production`.
- **Nieuwe versie:** eerst `npm run qa`, dan `npx opennextjs-cloudflare build && npx opennextjs-cloudflare deploy -- --env production`.
  Of via GitHub: workflow **Deploy (productie)**, met secrets `CLOUDFLARE_API_TOKEN` en `CLOUDFLARE_ACCOUNT_ID`.
- **Controle:** https://molukseeilanden.nl geeft 200 zonder `X-Robots-Tag`; `/robots.txt` toont `Allow: /`.
- **Terugdraaien:** `npx wrangler rollback --env production`.
