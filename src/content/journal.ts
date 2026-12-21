import type { ImageName } from "./images.generated";

export type Article = {
  slug: string;
  title: string;
  category: string;
  intro: string;
  image: ImageName;
  published: string;
  sections: { heading: string; body: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "beste-reistijd-molukken",
    title: "Wanneer ga je? De beste reistijd voor de Molukken",
    category: "Praktisch",
    intro: "Regent het op Bali, dan schijnt op Ambon misschien net de zon. De seizoenen werken hier anders dan je gewend bent.",
    image: "boot",
    published: "2026-12-21",
    sections: [
      { heading: "Midden-Molukken: ga niet blind op Bali af", body: ["Op Ambon, Saparua en Seram valt de meeste regen grofweg tussen mei en augustus. Dat is precies de periode waarin het op Bali juist droog is.", "Van oktober tot en met maart is het op Ambon doorgaans droger. Een bui kan altijd vallen, maar is vaak kort."] },
      { heading: "Banda: kijk naar de zee", body: ["Voor de Banda-eilanden telt vooral hoe rustig de zee is. De overgangsmaanden rond maart en april en van september tot en met november zijn meestal het kalmst.", "Dan is het zicht onder water vaak goed en varen boten betrouwbaarder."] },
      { heading: "Neem speling", body: ["Welke maand je ook kiest: plan minstens één extra dag voordat je terugvlucht vertrekt. Vluchten en boten kunnen door het weer verschuiven.", "Controleer voor vertrek ook het actuele reisadvies en de visumregels op Nederlandwereldwijd.nl."] },
    ],
  },
  {
    slug: "nootmuskaat-banda",
    title: "Hoe een klein nootje de wereld veranderde",
    category: "Verhalen",
    intro: "Het verhaal van Banda is mooi en pijnlijk tegelijk. Wie er reist, hoort het hele verhaal te kennen.",
    image: "nootmuskaat",
    published: "2026-12-20",
    sections: [
      { heading: "De enige plek op aarde", body: ["Eeuwenlang groeide nootmuskaat alleen op de Banda-eilanden. Handelaren uit Azië en de Arabische wereld kwamen er al lang voordat Europeanen de route vonden.", "In Europa was de specerij kostbaar. Dat maakte de kleine eilanden tot inzet van een grote strijd."] },
      { heading: "1621", body: ["De VOC wilde de handel volledig in handen krijgen. In 1621 veroverde Jan Pieterszoon Coen de eilanden met grof geweld. Het grootste deel van de bevolking werd gedood, verdreven of tot slaaf gemaakt.", "Daarna werkten tot slaaf gemaakte mensen op de nootmuskaatplantages, de zogeheten perken."] },
      { heading: "Banda nu", body: ["Nog steeds groeien nootmuskaatbomen in de schaduw van hoge kenaribomen. Bewoners drogen de noten en maken jam en snoep van de vrucht.", "Loop mee met een lokale gids. Je ziet dan meer dan alleen een mooi uitzicht."] },
    ],
  },
  {
    slug: "molukse-keuken",
    title: "Papeda, colo-colo en een tafel vol mensen",
    category: "Eten & drinken",
    intro: "Vis van vanochtend, sago uit het bos en een sambal die alles wakker maakt.",
    image: "tafel",
    published: "2026-12-19",
    sections: [
      { heading: "Begin met papeda", body: ["Papeda is een zachte, bijna doorzichtige pap van sago. Je draait hem om twee stokjes en laat hem op je bord glijden.", "De smaak is mild. Daarom eet je hem met ikan kuah kuning: vis in een gele, frisse bouillon met kurkuma."] },
      { heading: "Colo-colo hoort erbij", body: ["Deze rauwe sambal van tomaat, ui, chili en citrus past bij vrijwel elke gegrilde vis. Elke familie heeft een eigen versie.", "Te heet? Vraag om een schaaltje ernaast."] },
      { heading: "Zoet met pit", body: ["Op het strand van Natsepa op Ambon eet je rujak: vers fruit met een dikke saus van pinda, palmsuiker en chili.", "Bestel er een jonge kokosnoot bij en blijf zitten tot de zon zakt."] },
    ],
  },
];
