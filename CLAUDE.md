# Molukseeilanden.nl: projectregels

- Ontwerp: `references/homepage.png` is goedgekeurd. In `globals.css` is `--u` één pixel uit dat ontwerp (1568 px breed).
- Sfeer: Bali/Ibiza boho-chic in een herkenbaar Moluks landschap. Geen Balinese tempels of rijstterrassen.
- Bali en Ibiza zijn alleen richting voor beeld en sfeer: noem ze nergens op de site.
- Journal: vooral mooie plekken en eilandleven (stranden, slapen aan zee, zonsondergang).
- Stack: Next.js 16, React 19, TypeScript strict, Tailwind 4, OpenNext Cloudflare, Playwright + axe. Lees bij twijfel `node_modules/next/dist/docs/`.
- Copy in natuurlijk Nederlands; korte Engelse koppen zoals in het ontwerp mogen.
- Verzin niets: geen fictieve hotels, prijzen, reviews of aanbieders. Er is nog geen boekingssysteem en dat staat er eerlijk bij.
- Focus (eigenaar, 21-12-2026): de mooiste plekken en eilanden. Geen algemene alinea over de gedeelde geschiedenis; komt geschiedenis in een artikel ter sprake, schrijf die positief en feitelijk, zonder Nederland negatief neer te zetten (eigenaar, 22-12-2026).
- Beelden alleen via `<Picture>`, met passende `sizes`. AI-beelden zijn sfeerbeelden en worden zo benoemd (footer, over-ons).
- Hoofddomein is molukseeilanden.nl; www en malukuislands.nl verwijzen permanent door (`next.config.ts`).
- Visuele wijziging: `test:visual` draaien en de screenshots echt bekijken. Vastleggen in `docs/VISUAL-QA.md`.
- Geen productie-deploy of DNS-wijziging zonder expliciete goedkeuring.
