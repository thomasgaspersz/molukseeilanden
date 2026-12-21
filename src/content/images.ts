import { imageManifest, type ImageName } from "./images.generated";

/** Alt-tekst en brandpunt (object-position) per beeld. Alle beelden zijn sfeerbeelden, zie docs/IMAGES.md. */
export const imageMeta: Record<ImageName, { alt: string; focus?: string }> = {
  hero: { alt: "Lachende vrouw met zonnebril en ijskoffie in een houten strandbar aan zee, met groene heuvels op de achtergrond", focus: "72% 45%" },
  verblijven: { alt: "Kleine villa van beton en teak met daybed en zwembad in een tropische tuin" },
  "slow-mornings": { alt: "Man en vrouw met zonnebril lachen bij een ijskoffie op een zonnig terras", focus: "60% 30%" },
  vervoer: { alt: "Twee scooterrijders met helm op een bochtige kustweg langs een blauwe baai", focus: "55% 40%" },
  experiences: { alt: "Snorkelaar zwemt door helder turquoise water boven een koraalrif", focus: "75% 40%" },
  "golden-hour": { alt: "Vier vrienden aan een houten tafel op het strand bij zonsondergang", focus: "60% 50%" },
  ambon: { alt: "Zonnig wit terras met rotan stoel en uitzicht over een baai met houten bootjes" },
  banda: { alt: "Kegelvormig vulkaaneiland aan een diepblauwe zeestraat met een houten boot op de voorgrond" },
  kei: { alt: "Vrijwel leeg strand met poederwit zand, palmen en een houten boot met uitleggers" },
  saparua: { alt: "Zandbaai onder kruidnagelbomen met een linnen daybed en een mand kruidnagels" },
  seram: { alt: "Houten paalbungalows boven een smaragdgroene baai onder begroeide kalkrotsen" },
  ternate: { alt: "Open houten terras met uitzicht op twee groene vulkaaneilanden" },
  halmahera: { alt: "Turquoise riviermonding tussen dicht regenwoud en wit strand, met een kano op het water" },
  morotai: { alt: "Twee kleine palmeilandjes, verbonden door een witte zandbank in turquoise water" },
  boot: { alt: "Reiziger met rugzak op de boeg van een houten boot, op weg naar groene eilanden" },
  nootmuskaat: { alt: "Geopende nootmuskaatvruchten met rode foelie in een gevlochten mand" },
  tafel: { alt: "Gedeelde Molukse tafel van bovenaf met gegrilde vis, sambal, vissoep en groenten" },
  strandclub: { alt: "Wit strand met parasols en houten ligbedden aan een turquoise lagune", focus: "60% 60%" },
  slaapkamer: { alt: "Slaapkamer met witte muren en hemelbed, open naar een palmtuin en de zee" },
  ontbijt: { alt: "Ontbijt met tropisch fruit en koffie op een houten tafel naast het zwembad" },
};

export type ImageData = (typeof imageManifest)[ImageName] & { name: ImageName; alt: string; focus?: string };

export function getImage(name: ImageName): ImageData {
  return { ...imageManifest[name], name, ...imageMeta[name] };
}

export const imageSrc = (name: ImageName, width: number, format: "avif" | "webp" = "webp") =>
  `/images/${name}-${imageManifest[name].hash}-${width}.${format}`;

export const ogImageSrc = (name: ImageName) => `/images/${name}-${imageManifest[name].hash}-og.jpg`;
