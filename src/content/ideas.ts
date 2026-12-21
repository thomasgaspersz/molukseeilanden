import type { ImageName } from "./images.generated";
import type { IslandSlug } from "./islands";

/** Een reisidee: een type verblijf, vervoer of ervaring. Bewust géén verzonnen accommodaties, prijzen of aanbieders. */
export type Idea = {
  id: string;
  title: string;
  label: string;
  text: string;
  image: ImageName;
  islands: IslandSlug[];
  kind?: "villa";
};

export const stays: Idea[] = [
  { id: "villa", kind: "villa", label: "Villa", title: "Een huis voor jullie samen", image: "verblijven", islands: ["ambon", "kei"], text: "Alle ruimte voor familie of vrienden. Het aanbod is klein, dus begin op tijd met zoeken." },
  { id: "strandbungalow", label: "Aan het strand", title: "Strandbungalow", image: "strandclub", islands: ["kei", "morotai", "seram"], text: "Wakker worden, drie stappen en je staat in zee. Vaak eenvoudig, altijd met uitzicht." },
  { id: "paalbungalow", label: "Boven het water", title: "Paalbungalow", image: "seram", islands: ["seram"], text: "Slapen boven een heldere baai, met bergbos in je rug en vissen onder je terras." },
  { id: "boutique", label: "Met karakter", title: "Klein hotel met een verhaal", image: "slaapkamer", islands: ["banda", "ambon", "ternate-tidore"], text: "Persoonlijke adressen, soms in een historisch pand, waar de eigenaar je op weg helpt." },
  { id: "homestay", label: "Bij bewoners", title: "Homestay", image: "ontbijt", islands: ["saparua", "kei", "banda", "halmahera", "ternate-tidore"], text: "Een kamer bij een familie, met ontbijt aan tafel en de beste tips van het eiland." },
  { id: "ecolodge", label: "In de natuur", title: "Ecolodge", image: "halmahera", islands: ["halmahera", "seram"], text: "Dicht bij het regenwoud, ideaal voor vogelaars en vroege vogels." },
];

export const transport: Idea[] = [
  { id: "scooter", label: "Op eigen tempo", title: "Scooter", image: "vervoer", islands: ["ambon", "kei", "ternate-tidore", "saparua", "banda"], text: "De fijnste manier om een klein eiland te verkennen. Rijd links, draag een helm en neem een geldig internationaal rijbewijs mee." },
  { id: "boot", label: "Van eiland naar eiland", title: "Boot & veer", image: "boot", islands: ["ambon", "saparua", "seram", "banda", "ternate-tidore", "halmahera", "morotai"], text: "Speedboten, veren en grote passagiersschepen verbinden de eilanden. Zee en weer bepalen het schema." },
  { id: "chauffeur", label: "Zonder zorgen", title: "Auto met chauffeur", image: "ambon", islands: ["ambon", "seram", "halmahera", "kei"], text: "Handig voor lange afstanden en bergwegen. Je chauffeur kent de weg en de goede eetstalletjes." },
];

export const experiences: Idea[] = [
  { id: "snorkelen", label: "In zee", title: "Snorkelen boven koraal", image: "experiences", islands: ["banda", "saparua", "kei", "morotai", "ambon"], text: "Stap vanaf het strand of een bootje het rif in. Raak niets aan en gebruik rifvriendelijke zonnebrand." },
  { id: "kruiden", label: "Proeven & ruiken", title: "Door de kruidentuinen", image: "nootmuskaat", islands: ["banda", "saparua", "ternate-tidore"], text: "Loop met een teler langs nootmuskaat en kruidnagel en ontdek waarom de wereld hierheen voer." },
  { id: "tafel", label: "Samen eten", title: "Aan een Molukse tafel", image: "tafel", islands: ["ambon", "saparua", "seram"], text: "Papeda, gele vissoep en gegrilde vis met colo-colo. Eten doe je hier samen." },
  { id: "eilandhoppen", label: "Een dag op het water", title: "Eilandhoppen", image: "morotai", islands: ["kei", "morotai", "banda"], text: "Met een lokale schipper langs zandbanken en onbewoonde eilandjes. Lunch mee, telefoon uit." },
  { id: "paradijsvogels", label: "Vroeg op", title: "Paradijsvogels spotten", image: "halmahera", islands: ["halmahera"], text: "In het donker het bos in en wachten op het eerste licht, met een gids die elke roep herkent." },
  { id: "golden-hour", label: "Einde van de dag", title: "Golden hour aan zee", image: "golden-hour", islands: ["kei", "ambon", "ternate-tidore", "banda"], text: "Geen programma. Wel een koud drankje, warm licht en goed gezelschap." },
];
