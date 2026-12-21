import type { ImageName } from "./images.generated";

export type IslandSlug = "ambon" | "banda" | "kei" | "saparua" | "seram" | "ternate-tidore" | "halmahera" | "morotai";

export type Island = {
  slug: IslandSlug;
  name: string;
  region: "Midden-Molukken" | "Zuidoost-Molukken" | "Noord-Molukken";
  image: ImageName;
  hook: string;
  intro: string;
  highlights: { title: string; text: string }[];
  getting: string;
  stay: string;
};

export const islands: Island[] = [
  {
    slug: "ambon",
    name: "Ambon",
    region: "Midden-Molukken",
    image: "ambon",
    hook: "Muziek, baaien en de start van bijna elke reis.",
    intro:
      "Ambon is het kloppende hart van de Midden-Molukken. In Ambon-stad hoor je overal muziek: UNESCO riep de stad in 2019 uit tot City of Music. Buiten de stad wachten stille baaien, oude forten en stranden waar je met een bord rujak naar de golven kijkt.",
    highlights: [
      { title: "Rujak op Natsepa", text: "Fruitsalade met pittige pindasaus, vers gemaakt bij de kraampjes aan het strand." },
      { title: "Duiken in de baai", text: "De baai van Ambon staat bekend om muckduiken: kleine, bijzondere dieren op een zandbodem." },
      { title: "Fort Amsterdam in Hila", text: "Een VOC-fort aan de noordkust, vlak bij een van de oudste kerken van het eiland." },
    ],
    getting: "Vlieg via Jakarta of Makassar naar luchthaven Pattimura (AMQ). Vanuit Tulehu vertrekken boten naar onder meer Saparua en Seram.",
    stay: "Kies een stadshotel als je kort blijft, of een kleinschalig adres aan de kust als je wilt duiken of uitrusten.",
  },
  {
    slug: "banda",
    name: "Banda-eilanden",
    region: "Midden-Molukken",
    image: "banda",
    hook: "Een vulkaan, nootmuskaat en kraakhelder water.",
    intro:
      "Elf kleine eilanden midden in de Bandazee, ooit de enige plek ter wereld waar nootmuskaat groeide. Je wandelt langs koloniale huizen op Banda Neira, kijkt uit op de vulkaan Gunung Api en snorkelt boven koraal dat na de uitbarsting van 1988 opvallend snel terugkwam.",
    highlights: [
      { title: "Fort Belgica", text: "Vijfhoekig fort boven Banda Neira, met uitzicht op de vulkaan en de baai." },
      { title: "Gunung Api", text: "Een steile klim over los gesteente. Vertrek vroeg en ga met een lokale gids." },
      { title: "Het eiland Run", text: "In 1667 kreeg Nederland Run officieel in handen; Engeland behield Manhattan." },
    ],
    getting: "Je reist via Ambon, per boot of met een kleine vlucht. Dienstregelingen wisselen met het seizoen en het weer, dus plan speling in.",
    stay: "Op Banda Neira slaap je vooral in guesthouses en kleine hotels, vaak met een terras aan het water.",
  },
  {
    slug: "kei",
    name: "Kei-eilanden",
    region: "Zuidoost-Molukken",
    image: "kei",
    hook: "Zand zo fijn als poedersuiker.",
    intro:
      "De Kei-eilanden zijn er voor wie blote voeten wil. Bij Ngurbloat loop je kilometers over spierwit, poederfijn zand. Daarbuiten vind je zandbanken, grotten met helder zoet water en dorpen waar het leven zich aan zee afspeelt.",
    highlights: [
      { title: "Ngurbloat", text: "Ook wel Pasir Panjang, het lange strand. Kom aan het eind van de middag voor het zachte licht." },
      { title: "Ngurtafur", text: "Een lange zandbank die bij laagwater de zee in slingert." },
      { title: "Goa Hawang", text: "Een grot met blauw zoet water, waar je op zonnige dagen het licht ziet binnenvallen." },
    ],
    getting: "Vlieg vanaf Ambon naar Langgur (LUV) op Kei Kecil.",
    stay: "Eenvoudige strandbungalows en homestays rond Ngurbloat, met het strand als voortuin.",
  },
  {
    slug: "saparua",
    name: "Saparua & Lease",
    region: "Midden-Molukken",
    image: "saparua",
    hook: "Kruidnagel, verhalen en trage dagen.",
    intro:
      "Saparua, Haruku en Nusalaut vormen samen de Lease-eilanden. Voor veel Molukse families in Nederland liggen hier hun wortels. Je ruikt drogende kruidnagels langs de weg, bezoekt Fort Duurstede en leert over sasi: de traditie die de natuur op gezette tijden rust geeft.",
    highlights: [
      { title: "Fort Duurstede", text: "Hier begon in 1817 de opstand onder leiding van Thomas Matulessy, bekend als Pattimura." },
      { title: "Kruidnageltuinen", text: "Loop met een bewoner mee door de tuinen achter de dorpen." },
      { title: "Snorkelen bij Nusalaut", text: "Het kleinste eiland van de drie heeft mooie riffen vlak voor de kust." },
    ],
    getting: "Met de boot vanuit Tulehu op Ambon. Reken op ongeveer een uur varen naar Saparua.",
    stay: "Kleine guesthouses en kamers bij families. Stem je komst vooraf af.",
  },
  {
    slug: "seram",
    name: "Seram",
    region: "Midden-Molukken",
    image: "seram",
    hook: "Regenwoud dat recht de zee in valt.",
    intro:
      "Seram is het grootste eiland van de Midden-Molukken en wordt door Molukkers Nusa Ina genoemd: het moedereiland. Aan de noordkust rijzen kalkrotsen op uit een smaragdgroene baai. In het binnenland beschermt nationaal park Manusela bergbos en zeldzame vogels.",
    highlights: [
      { title: "De baai van Sawai", text: "Een dorp op palen, steile rotsen en water waar je de bodem ziet." },
      { title: "Nationaal park Manusela", text: "Meerdaagse trektochten met lokale gidsen, langs bergdorpen en door dicht bos." },
      { title: "Binaiya", text: "Met ruim 3.000 meter de hoogste berg van de Molukken." },
    ],
    getting: "Met de boot van Tulehu (Ambon) naar Amahai, daarna per auto over de bergen naar de noordkust.",
    stay: "Paalbungalows en eenvoudige lodges aan de noordkust. Boek ruim van tevoren.",
  },
  {
    slug: "ternate-tidore",
    name: "Ternate & Tidore",
    region: "Noord-Molukken",
    image: "ternate",
    hook: "Twee vulkanen, twee sultanaten, één zeestraat.",
    intro:
      "Ternate en Tidore liggen op een steenworp van elkaar en waren eeuwenlang rivalen in de handel in kruidnagel. Nu drink je er koffie met uitzicht op de overkant, bezoek je oude forten en rijd je in een halve dag het eiland rond.",
    highlights: [
      { title: "Fort Tolukko", text: "Een klein Portugees fort met uitzicht over zee, Tidore en Halmahera." },
      { title: "Gamalama", text: "De actieve vulkaan van Ternate. Controleer altijd eerst de actuele situatie." },
      { title: "Rondje Tidore", text: "Rustige kustweg langs dorpen, kruidentuinen en uitzichtpunten." },
    ],
    getting: "Vlieg naar Ternate (TTE). Naar Tidore vaar je in korte tijd met een speedboot of veerboot.",
    stay: "Hotels in Ternate-stad en kleinere guesthouses op Tidore.",
  },
  {
    slug: "halmahera",
    name: "Halmahera",
    region: "Noord-Molukken",
    image: "halmahera",
    hook: "Ongerept, groot en vol paradijsvogels.",
    intro:
      "Het grootste eiland van de Molukken is nog altijd onbekend terrein voor de meeste reizigers. In de bossen leeft de wallaceparadijsvogel, die je in de vroege ochtend hoort voordat je hem ziet. Langs de kust vind je mangroven, riviermondingen en vrijwel lege stranden.",
    highlights: [
      { title: "Paradijsvogels", text: "Ga voor zonsopkomst met een gids naar de baltsplaats van de wallaceparadijsvogel." },
      { title: "Aketajawe-Lolobata", text: "Nationaal park met laaglandregenwoud en bijzondere vogels." },
      { title: "Jailolo", text: "Baai en vulkanen aan de westkust, goed te bereiken vanaf Ternate." },
    ],
    getting: "Neem vanuit Ternate de boot naar Sofifi of Jailolo en reis over land verder.",
    stay: "Ecolodges en duikadressen op een handvol plekken, daarbuiten eenvoudige penginapans.",
  },
  {
    slug: "morotai",
    name: "Morotai",
    region: "Noord-Molukken",
    image: "morotai",
    hook: "Zandbanken en wrakken in het uiterste noorden.",
    intro:
      "Morotai ligt aan de rand van de Stille Oceaan. In de Tweede Wereldoorlog was het een belangrijke geallieerde basis en onder water liggen nog altijd wrakken. Boven water draait het om eilandjes als Dodola, waar bij laagwater een zandbank tevoorschijn komt.",
    highlights: [
      { title: "Dodola", text: "Twee eilandjes die bij laagwater door wit zand met elkaar zijn verbonden." },
      { title: "Wrakduiken", text: "Overblijfselen uit de Tweede Wereldoorlog, voor ervaren duikers met een lokale duikschool." },
      { title: "Surfen", text: "De noordkust vangt deining uit de Stille Oceaan. Alleen voor gevorderden." },
    ],
    getting: "Via Ternate, met een kleine vlucht of per boot naar Daruba.",
    stay: "Kleinschalige resorts en guesthouses rond Daruba.",
  },
];

export const getIsland = (slug: string) => islands.find((i) => i.slug === slug);
