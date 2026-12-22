# Visuele QA

Referentie: `references/homepage.png`. Captures met `npm run test:visual` tegen de Cloudflare-preview.

## Ronde 1
| Bevinding | Oplossing |
|---|---|
| "Find your" werd afgesneden door de grote tegel | kleinere kop |
| Serifregel in de hero breder dan de kop | maten op elkaar afgestemd, zon en streep verplaatst |
| Monsterablad over de tekst | nieuw blad, lager geplaatst, alleen vanaf 1280 px |
| Mobiel: herotekst over het gezicht | hoogte van de foto begrensd |
| 320 px: menuknop buiten beeld | logo schaalt mee |
| Mobiele eilandenlijst erg lang | twee kolommen |

## Ronde 2
| Bevinding | Oplossing |
|---|---|
| axe: label van het taalmenu kwam niet overeen met de zichtbare tekst | zichtbare tekst "NL" plus verborgen toelichting |
| 320 px: zoekpaneel iets te breed | krimpende kolommen, test toegevoegd |
| E2E: tegels lagen over de datumkiezer, "Klaar" was niet aanklikbaar | hero in hogere laag |

## Ronde 3
Logo met koraalaccent op "eilanden" (3,7:1 op cream). Geen nieuwe bevindingen. E2E groen in Chromium, mobiel, Firefox en WebKit; axe 22/22.

## Ronde 4
Contactpagina toegevoegd. Staartletters in de kop raakten de serifregel: iets meer witruimte in `PageHero`.

## Ronde 5
Logo: "Eilanden" met hoofdletter en in zeeblauwgroen (4,6:1 op cream), zodat de twee e's niet meer in elkaar overlopen.
Tweede kleurthema "oceaan" toegevoegd (`NEXT_PUBLIC_THEME=oceaan` tijdens de build). Live staat het crème thema.

## Ronde 6
| Bevinding | Oplossing |
|---|---|
| Keuzelijst bij "Waarheen?" oogde als standaard browserlijst | eigen lijst met foto en regio, ook voor "Met wie?"; volledig met toetsenbord te bedienen |
| Vijf foto's van matige kwaliteit (korrel, vervormde armen en details) | opnieuw gemaakt zonder uitsnede uit het ontwerp |
| Foto's niet overal in dezelfde stijl | eilanden, vervoer, eten en artikelen in één boho-stijl |

## Ronde 7
Logo: "Eilanden" op verzoek terug naar koraalrood (3,7:1 op cream, groot en vet), hoofdletter blijft.

## Ronde 8
| Bevinding | Oplossing |
|---|---|
| Nieuw woordmerk gekozen (optie 02) | "Molukse" vet, "eilanden" in de schuine serif en in #ef7c61 (2,4:1 op cream; logo's zijn uitgezonderd van de contrasteis); zon blijft, golven ook in #ef7c61 (header, footer en favicon) |
| Breder dan 1800 px: monsterablad zweeft los | daar verborgen |
| Breder dan 2200 px: hoofd in de herofoto afgesneden | brandpunt per breedte; op 3440 px blijft het gezicht vrij, het haar raakt de rand |

## Ronde 9
Lettertype van het logo terug naar Figtree vet met hoofdletter E; alleen de kleur #ef7c61 (letters en golven) blijft van ronde 8.

## Ronde 10
Acht artikelen over duikplekken en locaties, elk met een eigen beeld. Eerste beeld bij Halmahera afgekeurd (boot hing onder water) en opnieuw gemaakt.

## Ronde 11
Favicon.ico (16/32/48), Apple-icoon (180, vierkant) en webmanifest met maskable icoon toegevoegd, gemaakt van icon.svg.

## Ronde 12
Drie artikelen over bekende adressen (Banda Neira, duikresorts, Ora en Kei) met eigen sfeerbeeld; elk artikel meldt dat de foto geen opname van die adressen is.

## Ronde 13
Artikel over de Molukse rootsreis met sfeerbeeld van een dorpsstraat.

## Ronde 14
SEO-titels op Molukken, reizen, vakantie, rondreis, hotels en resorts. Nieuw overzichtsartikel hotels en resorts; op /verblijven een regel met link eronder (1440 bekeken: rustig onder de kaarten).

## Ronde 15
Eigen artikelen per zoekterm (reizen, vakantie, eilandhoppen, hotels, resorts, villa's, strandvakantie); /verblijven linkt naar hotels, resorts en villa's. Overzichtsartikel hotels+resorts vervangen door hotels (308-doorverwijzing).

## Ronde 16
Artikelen Ambon, snorkelen, scooter huren en vakantiehuis; koppen beginnen met het zoekwoord van de metaTitle. Linktest krijgt test.slow() (aantal pagina's gegroeid).

## Ronde 17
Elf nieuwe sfeerbeelden voor de zoekwoordartikelen; alle beeldbestanden hebben een beschrijvende Nederlandse naam (scripts/image-seo-names.mjs). Koppen: overflow-wrap en op smalle schermen afbreken, want "bezienswaardigheden" liep op 390 px buiten beeld (390 en 1440 bekeken).
