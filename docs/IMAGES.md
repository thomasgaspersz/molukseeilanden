# Beelden

Alle beelden zijn AI-gegenereerd met Nano Banana (`gemini-nano-banana-3`). Prompts: `scripts/image-prompts.mjs`.
De hero en de vijf tegels gebruiken een uitsnede van `references/homepage.png` als referentie. Personen bestaan niet;
eilandfoto's tonen het type landschap, niet de werkelijke plek.

SEO: elk beeld krijgt een beschrijvende bestandsnaam uit `scripts/image-seo-names.mjs` (nieuw beeld = daar een naam toevoegen).

1. `npm run images` (vereist `GEMINI_API_KEY`) schrijft naar `assets/source/` (niet in git). Opnieuw maken: `node scripts/generate-images.mjs naam --force`.
2. `npm run images:optimize` maakt AVIF, WebP en social-afbeeldingen in `public/images/` en `src/content/images.generated.ts`.

Echte foto gebruiken: zet hem onder dezelfde naam in `assets/source/`, optimaliseer en pas de alt-tekst aan in `src/content/images.ts`.
Bewaar een back-up van `assets/source/`: `images:optimize` ruimt varianten op waarvan de bron ontbreekt.
