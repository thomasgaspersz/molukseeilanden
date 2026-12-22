import { imageManifest, type ImageName } from "./images.generated";

/** Alt-tekst en brandpunt (object-position) per beeld. Alle beelden zijn sfeerbeelden, zie docs/IMAGES.md. */
export const imageMeta: Record<ImageName, { alt: string; focus?: string }> = {
  hero: { alt: "Lachende vrouw met zonnebril en ijskoffie in een houten strandbar aan zee, met groene heuvels op de achtergrond", focus: "72% 45%" },
  verblijven: { alt: "Lage villa van licht beton en teak met daybed op het terras en een zwembad in een tropische tuin" },
  "slow-mornings": { alt: "Lachend stel in linnen overhemden met ijskoffie in een open eilandcafé aan een baai", focus: "65% 40%" },
  vervoer: { alt: "Twee scooterrijders met helm op crèmekleurige scooters langs een kustweg met palmen en een blauwe baai", focus: "78% 65%" },
  experiences: { alt: "Snorkelaar met vinnen zwemt door helder water boven een kleurrijk koraalrif", focus: "70% 45%" },
  "golden-hour": { alt: "Vier vrienden aan een houten tafel op het strand bij zonsondergang, met een vulkaaneiland aan de horizon", focus: "52% 60%" },
  ambon: { alt: "Zonnig wit terras met rotan stoel en uitzicht over een baai met houten bootjes" },
  banda: { alt: "Wit terras met linnen loungebank en uitzicht over een zeestraat op een kegelvormig vulkaaneiland" },
  kei: { alt: "Vrijwel leeg strand met wit zand, een franjeparasol en linnen kussens op een geweven kleed", focus: "70% 60%" },
  saparua: { alt: "Zandbaai onder kruidnagelbomen met een linnen daybed en een mand kruidnagels" },
  seram: { alt: "Houten paalbungalows boven een smaragdgroene baai onder begroeide kalkrotsen" },
  ternate: { alt: "Open houten terras met uitzicht op twee groene vulkaaneilanden" },
  halmahera: { alt: "Turquoise riviermonding tussen dicht regenwoud en wit strand, met een kano op het water" },
  morotai: { alt: "Twee kleine palmeilandjes, verbonden door een witte zandbank in turquoise water" },
  boot: { alt: "Reiziger met strohoed op linnen kussens in de boeg van een houten boot, op weg naar groene eilanden" },
  nootmuskaat: { alt: "Geopende nootmuskaatvruchten met rode foelie in een keramieken schaal op linnen" },
  tafel: { alt: "Gedeelde Molukse lunch van bovenaf met gegrilde vis, sambal, papeda, gele vissoep en fruit aan zee" },
  strandclub: { alt: "Wit strand met parasols en houten ligbedden aan een turquoise lagune", focus: "60% 60%" },
  slaapkamer: { alt: "Slaapkamer met witte muren en hemelbed, open naar een palmtuin en de zee" },
  ontbijt: { alt: "Ontbijt met tropisch fruit en koffie op een houten tafel naast het zwembad" },
  archipel: { alt: "Wit terras met bougainville en linnen loungebank boven een zee vol groene eilanden" },
  aankomst: { alt: "Stel met strohoeden loopt over een houten steiger naar een wit strand met palmen", focus: "50% 55%" },
  haven: { alt: "Vier vrienden stappen van een houten boot met linnen zonnedoek op een klein wit strand", focus: "50% 60%" },
  koraal: { alt: "Houten boot met zonnedoek boven een koraalrif in helder turquoise water, met twee snorkelaars ernaast" },
  stranden: { alt: "Baai met wit zand, een zitplek onder linnen doeken en franjeparasols aan turquoise water" },
  zonsondergang: { alt: "Lage tafels, kussens en lichtslingers op het strand bij zonsondergang, met een vulkaaneiland aan de horizon" },
  "duiken-banda": { alt: "Duiker zweeft langs een rifhelling vol tafelkoraal en kleine oranje vissen" },
  "duiken-ambon": { alt: "Drie lachende duikers op de rand van een houten boot in een groene baai" },
  "duiken-morotai": { alt: "Duiker bij een begroeid vliegtuigwrak op een zandbodem, met een school zilveren vissen" },
  "duiken-halmahera": { alt: "Ondiep koraalrif met zeegras en zand, met zonnestralen door het water" },
  "lease-eilanden": { alt: "Houten boot aan een wit strand met palmen, met kokosnoten en snorkelmaskers op een kleed" },
  "sawai": { alt: "Rotan stoel op het houten terras van een paalhuisje boven een groene baai met kalkrotsen" },
  "kei-lagune": { alt: "Houten boot met twee reizigers in een turquoise lagune tussen begroeide rotsen" },
  "ternate-kustweg": { alt: "Crèmekleurige scooter bij een wit koffietentje langs een kustweg, met een vulkaaneiland aan de overkant" },
  "banda-veranda": { alt: "Witte veranda met teakhouten stoelen en uitzicht over een haventje op een groene vulkaan" },
  "duikresort": { alt: "Houten steiger met een duikboot en duikflessen, met bungalows tussen de palmen op de achtergrond" },
  "strandhuisje": { alt: "Houten strandhuisje met veranda en hangmat op een wit strand onder palmen" },
  "reizen-molukken": { alt: "Twee reizigers met linnen tassen stappen van een speedboot op een houten steiger bij een groen eiland op de Molukken" },
  "vakantie-molukken": { alt: "Vrouw met strohoed loopt op blote voeten over een leeg wit strand onder palmen, met groene eilandjes aan de horizon" },
  eilandhoppen: { alt: "Twee reizigers op het bankje van een houten boot met zonnedak, op weg naar een rij groene eilanden" },
  "hotel-ambon": { alt: "Lichte hotelkamer met tweepersoonsbed en openslaande deuren naar een balkon met uitzicht over een baai en een kustplaats" },
  "resort-zee": { alt: "Rij houten paalbungalows met rieten daken, verbonden door een vlonder boven helder groen water onder begroeide kalkrotsen" },
  "villa-water": { alt: "Teakhouten terras van een villa op palen met daybed en een trapje naar helder turquoise water boven koraal" },
  strandvakantie: { alt: "Twee strandstoelen en een franjeparasol op een lang, leeg wit strand met palmen aan turquoise water" },
  "ambon-rotspoort": { alt: "Natuurlijke rotsboog van kalksteen in zee voor een rotsachtige, groene kust, met golven door de opening" },
  snorkelen: { alt: "Snorkelaar zweeft boven een ondiep koraalrif vol vissen, met boven water een houten boot en een groen eilandje" },
  scooter: { alt: "Reiziger met helm rijdt op een crèmekleurige scooter over een bochtige kustweg tussen palmen en een turquoise baai" },
  vakantiehuis: { alt: "Wit eilandhuis met golfplaten dak en een veranda met rotan stoelen en ontbijt, in een tuin met frangipani bij de zee" },
  dorp: { alt: "Rustige dorpsstraat met witte huizen, kruidnagels die op matten drogen, een kerktoren en de zee aan het eind" },
};

export type ImageData = (typeof imageManifest)[ImageName] & { name: ImageName; alt: string; focus?: string };

export function getImage(name: ImageName): ImageData {
  return { ...imageManifest[name], name, ...imageMeta[name] };
}

export const imageSrc = (name: ImageName, width: number, format: "avif" | "webp" = "webp") =>
  `/images/${imageManifest[name].file}-${imageManifest[name].hash}-${width}.${format}`;

export const ogImageSrc = (name: ImageName) => `/images/${imageManifest[name].file}-${imageManifest[name].hash}-og.jpg`;
