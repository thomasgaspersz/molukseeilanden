# Molukseeilanden.nl

Island life. Op jouw manier. Nederlandse reis- en inspiratiesite over de Molukse eilanden.
Next.js 16 (App Router, volledig statisch gerenderd) op Cloudflare Workers via OpenNext, met dezelfde stack als foilsurfen.nl.

```bash
npm ci
npm run dev                          # http://localhost:3000
npm run build:cf                     # Cloudflare-build
npm run preview:serve                # workerd-preview op http://localhost:8787
npm run test:e2e                     # Chromium, Firefox, WebKit en mobiel
npm run test:accessibility           # axe, WCAG 2.2 AA
ITERATION=03 npm run test:visual     # screenshots in artifacts/screenshots/iteration-03
```

- Ontwerp: `references/homepage.png` · regels: `CLAUDE.md` · beelden: `docs/IMAGES.md` · live zetten: `docs/DEPLOYMENT.md`
- Content staat in `src/content/` (eilanden, ideeën, journal).
