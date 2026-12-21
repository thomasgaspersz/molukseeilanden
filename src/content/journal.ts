import type { ImageName } from "./images.generated";

export type Article = {
  slug: string;
  title: string;
  /** Kortere titel en beschrijving voor zoekmachines; standaard titel en intro. */
  metaTitle?: string;
  description?: string;
  category: string;
  intro: string;
  image: ImageName;
  published: string;
  sections: { heading: string; body: string[] }[];
  faq?: { q: string; a: string }[];
  links?: { label: string; href: string }[];
};

export const articles: Article[] = [
  {
    slug: "mooiste-stranden-molukken",
    title: "De mooiste stranden van de Molukken",
    metaTitle: "De mooiste stranden van de Molukken",
    description: "Van het poederzachte Ngurbloat op Kei tot de zandbanken van Dodola en Nailaka: dit zijn de mooiste stranden van de Molukken, met tips per plek.",
    category: "Stranden",
    intro: "Schoenen uit, telefoon weg. Op deze stranden heb je alleen een handdoek en een verse kokosnoot nodig.",
    image: "stranden",
    published: "2026-12-21",
    sections: [
      { heading: "Ngurbloat, Kei-eilanden", body: ["Kilometers wit zand, zo fijn als poedersuiker. Bewoners noemen het Pasir Panjang: het lange strand. De zee loopt langzaam af en de palmen geven schaduw.", "Het strand ligt op het westen. Blijf dus zitten tot de zon in zee zakt."] },
      { heading: "Ngurtafur en Bair, Kei-eilanden", body: ["Ngurtafur is een smalle zandbank die bij laagwater ver de zee in slingert. Je loopt er met aan twee kanten turquoise water.", "Bij Bair vaar je tussen begroeide rotsen door naar stille lagunes. Combineer de twee op een dag met een lokale schipper en vraag vooraf naar het tij."] },
      { heading: "Hatta en Nailaka, Banda-eilanden", body: ["Op Hatta liggen eenvoudige homestays aan een wit strand, met het rif bijna voor de deur. Zwemmen, lezen, snorkelen, eten: meer hoeft niet.", "Nailaka is een piepklein eiland met poederwit zand bij de punt van Run. In tien minuten ben je rond."] },
      { heading: "De baai bij Sawai, Seram", body: ["Aan de noordkust van Seram rijzen groene rotswanden op achter helder, ondiep water. Hier vind je kleine stroken strand en houten huisjes op palen, zoals bij Ora."] },
      { heading: "Dodola, Morotai", body: ["Twee palmeilandjes die bij laagwater door een witte zandbank met elkaar verbonden zijn. Ga vroeg, neem water en schaduw mee en vaar terug als het zand weer verdwijnt."] },
      { heading: "Zo geniet je met respect", body: ["Op veel stranden zwemmen bewoners met kleding aan. Trek iets over je badkleding aan zodra je het strand verlaat.", "Neem je afval weer mee en koop je lunch bij een kraampje in de buurt."] },
    ],
    faq: [
      { q: "Wat is het mooiste strand van de Molukken?", a: "Voor zacht wit zand kies je Ngurbloat op de Kei-eilanden. Zoek je strand en koraal op één plek, ga dan naar Hatta bij Banda." },
      { q: "Zijn de stranden druk?", a: "Meestal niet. In het weekend en op feestdagen komen er wel veel mensen uit de buurt, vooral op Ambon en Kei." },
    ],
    links: [
      { label: "Kei-eilanden", href: "/eilanden/kei" },
      { label: "Banda-eilanden", href: "/eilanden/banda" },
      { label: "Morotai", href: "/eilanden/morotai" },
      { label: "Slapen aan zee", href: "/journal/slapen-aan-zee-molukken" },
    ],
  },
  {
    slug: "slapen-aan-zee-molukken",
    title: "Slapen aan zee: van paalbungalow tot strandhuisje",
    metaTitle: "Slapen aan zee op de Molukken",
    description: "Wakker worden boven een heldere baai of met je voeten in het zand? Ontdek waar je op de Molukken het mooist aan zee slaapt en wat je kunt verwachten.",
    category: "Verblijven",
    intro: "Gordijnen open en de zee ligt voor je. Zo vind je op de Molukken een plek die klein, rustig en bijzonder is.",
    image: "seram",
    published: "2026-12-21",
    sections: [
      { heading: "Boven het water op Seram", body: ["Aan de noordkust slaap je in houten huisjes op palen, met het bos achter je en een heldere baai onder je terras. Overdag vaar je langs de rotsen, 's avonds hoor je alleen het water."] },
      { heading: "In het zand op Kei", body: ["Rond Ngurbloat vind je eenvoudige strandbungalows en homestays. Je ontbijt met uitzicht op zee en loopt zo het strand op."] },
      { heading: "Aan de kade van Banda Neira", body: ["Hier slaap je in kleine hotels en guesthouses, soms in een oud pand. Kies een kamer met een terras aan het water en kijk bij je koffie uit op de vulkaan.", "Wil je het nog stiller, ga dan een paar nachten naar Hatta of Ai."] },
      { heading: "Met uitzicht op Ternate", body: ["Aan de zuidkant van Ternate kijk je uit over de zeestraat naar Maitara en Tidore. Een kamer met balkon is hier de moeite waard."] },
      { heading: "Eenvoudig is hier de luxe", body: ["Verwacht geen grote resorts. Op kleine eilanden kunnen stroom, warm water en wifi beperkt zijn. Vraag er vooraf naar, dan kom je niet voor verrassingen te staan.", "De mooiste adressen hebben maar een paar kamers. Leg ze vroeg vast en houd rekening met een boot die een dag later vaart.", "De foto's bij dit artikel zijn sfeerbeelden en tonen geen bestaande accommodaties."] },
    ],
    faq: [
      { q: "Zijn er luxe resorts op de Molukken?", a: "Weinig. Het aanbod bestaat vooral uit kleine hotels, duikadressen, bungalows en homestays. De ligging maakt het bijzonder." },
      { q: "Kun je hier een verblijf boeken?", a: "Nog niet. Gebruik deze plekken als inspiratie, of stel ons je vraag via de contactpagina." },
    ],
    links: [
      { label: "Alle soorten verblijven", href: "/verblijven" },
      { label: "Seram", href: "/eilanden/seram" },
      { label: "Kei-eilanden", href: "/eilanden/kei" },
      { label: "Mooiste stranden", href: "/journal/mooiste-stranden-molukken" },
    ],
  },
  {
    slug: "zonsondergang-molukken",
    title: "Golden hour: de mooiste plekken voor zonsondergang",
    metaTitle: "Mooiste zonsondergangen op de Molukken",
    description: "Waar zie je de mooiste zonsondergang op de Molukken? Van het strand van Ngurbloat tot Fort Belgica op Banda en de westkust van Ternate.",
    category: "Eilandleven",
    intro: "Rond zes uur valt alles stil. Warm licht, blote voeten, iets kouds te drinken. Hier wil je dan zijn.",
    image: "zonsondergang",
    published: "2026-12-21",
    sections: [
      { heading: "Ngurbloat, Kei-eilanden", body: ["Dit brede strand ligt op het westen, met niets tussen jou en de horizon. Bij laagwater spiegelt de lucht in het natte zand."] },
      { heading: "Fort Belgica, Banda Neira", body: ["Vanaf de muren kijk je over de daken en de baai naar de vulkaan Gunung Api. Kom een uur voor zonsondergang en vraag tot hoe laat je naar binnen kunt.", "Het fort hoort bij de gewelddadige geschiedenis van de VOC op Banda. Lees die vooraf, dan kijk je met andere ogen."] },
      { heading: "De westkust van Ternate", body: ["Volg de kustweg naar Kastela, waar de zon in zee verdwijnt. Jikomalamo, in het noordwesten, is fijn om eerst te zwemmen en daarna te blijven hangen.", "Rijd je op de scooter terug, doe dat dan rustig en met goed licht: het is snel donker."] },
      { heading: "Vanaf het water", body: ["Misschien wel de mooiste plek is een houten boot. Vraag je schipper aan het einde van een dag eilandhoppen om de motor even uit te zetten."] },
      { heading: "Maak er een avond van", body: ["Bestel gegrilde vis met colo-colo en blijf zitten tot de sterren er zijn. Alcohol is niet overal te koop of gebruikelijk. Een jonge kokosnoot smaakt minstens zo goed."] },
    ],
    faq: [
      { q: "Hoe laat gaat de zon onder op de Molukken?", a: "Het hele jaar rond half zeven, afhankelijk van het eiland en de maand. Het is daarna snel donker." },
      { q: "Waar kun je de zon zien opkomen?", a: "Zoek een strand op het oosten, of klim met een lokale gids voor zonsopkomst naar een uitzichtpunt." },
    ],
    links: [
      { label: "Ternate & Tidore", href: "/eilanden/ternate-tidore" },
      { label: "Banda-eilanden", href: "/eilanden/banda" },
      { label: "De geschiedenis van Banda", href: "/journal/nootmuskaat-banda" },
      { label: "Meer experiences", href: "/experiences" },
    ],
  },
  {
    slug: "mooiste-eilanden-molukken",
    title: "Welk eiland past bij jou? De mooiste eilanden van de Molukken",
    metaTitle: "De mooiste eilanden van de Molukken",
    description: "Strand, koraal, vulkanen of regenwoud? Ontdek de mooiste eilanden van de Molukken en kies het eiland dat past bij hoe jij vakantie viert.",
    category: "Eilandleven",
    intro: "Meer dan duizend eilanden in het oosten van Indonesië, tussen Sulawesi en Nieuw-Guinea. Begin bij wat je het liefst doet.",
    image: "archipel",
    published: "2026-12-21",
    sections: [
      { heading: "Voor strand en stilte: Kei", body: ["Wit zand, zandbanken en lange lunches in de schaduw. Kies Kei als je vooral wilt landen en weinig wilt moeten."] },
      { heading: "Voor koraal en karakter: Banda", body: ["Een vulkaan voor de deur, oude straatjes en helder water. Op Banda Neira loop je alles; daarna vaar je door naar Hatta, Ai of Run."] },
      { heading: "Voor muziek en goed eten: Ambon", body: ["Ambon heeft koffiezaken, livemuziek en vis die net van de boot komt. Trek na de stad naar een rustige baai."] },
      { heading: "Voor slow days: Saparua", body: ["Dorpen, kruidnagelgeur en stille wegen voor je scooter. Voor veel Molukse families in Nederland begint hier het familieverhaal."] },
      { heading: "Voor groen en uitzicht: Seram en Ternate", body: ["Op Seram slaap je tussen regenwoud en zee. Op Ternate drink je koffie met uitzicht op een vulkaan aan de overkant."] },
      { heading: "Voor een eiland voor jezelf: Morotai en Halmahera", body: ["In het noorden kom je weinig andere reizigers tegen. Hier vind je zandbanken, lange lege kusten en bossen met paradijsvogels."] },
    ],
    faq: [
      { q: "Waar liggen de Molukken?", a: "In het oosten van Indonesië, tussen Sulawesi en Nieuw-Guinea. Ze vormen twee provincies: Maluku en Noord-Maluku." },
      { q: "Welk eiland is het beste voor een eerste keer?", a: "Begin op Ambon en combineer het met Banda of Kei. Zo heb je stad, zee en strand in één reis." },
    ],
    links: [
      { label: "Bekijk alle eilanden", href: "/eilanden" },
      { label: "Route voor 2 of 3 weken", href: "/journal/rondreis-molukken" },
      { label: "Zo kom je er", href: "/journal/hoe-kom-je-op-de-molukken" },
    ],
  },
  {
    slug: "snorkelen-duiken-molukken",
    title: "Snorkelen en duiken op de Molukken: de mooiste plekken",
    metaTitle: "Snorkelen en duiken op de Molukken",
    description: "Koraalwanden bij Banda, bijzondere kleine dieren bij Ambon en wrakken bij Morotai. Lees waar en wanneer je het best snorkelt en duikt op de Molukken.",
    category: "Eilandleven",
    intro: "Van koraal vlak voor de kade tot hamerhaaien in open zee. Dit vind je waar, en in welke maanden.",
    image: "koraal",
    published: "2026-12-21",
    sections: [
      { heading: "Banda: koraal onder de vulkaan", body: ["In 1988 stroomde lava van de Gunung Api de zee in. Op die plek groeide het koraal daarna opvallend snel terug. Je kunt er ook snorkelend van genieten.", "Duikers komen tussen september en november voor scholen hamerhaaien in de Bandazee. Meestal gaat dat vanaf een duikschip waarop je slaapt. Een garantie dat je ze ziet, is er niet."] },
      { heading: "Ambon: klein en vreemd", body: ["De baai van Ambon is bekend om muckduiken: speuren op een donkere zandbodem naar kleine, goed gecamoufleerde dieren. Het zicht is er vaak beperkt, maar daar kom je ook niet voor.", "Vermijd liever mei tot en met augustus, als hier de meeste regen valt."] },
      { heading: "Kei, Nusalaut en Morotai", body: ["Rond de Kei-eilanden is het water op goede dagen heel helder. Het duiken staat er nog in de kinderschoenen, dus regel je duiken vooraf. Bij Nusalaut, naast Saparua, liggen riffen vlak voor de kust.", "Bij Morotai liggen wrakken uit de Tweede Wereldoorlog. Die zijn voor ervaren duikers, samen met een lokale duikschool."] },
      { heading: "Veilig en met respect", body: ["Ga niet alleen het water in en vraag bewoners naar de stroming. Controleer of je reisverzekering duiken dekt en plan geen duik in de laatste 24 uur voor je vlucht.", "Raak het koraal niet aan en ga er niet op staan. Geldt er sasi, dan is een stuk zee tijdelijk gesloten zodat de natuur kan herstellen. Houd je daaraan."] },
    ],
    faq: [
      { q: "Wat is de beste tijd om te duiken bij Banda?", a: "De maanden met een kalme zee: rond maart en april en van september tot en met november." },
      { q: "Kun je op de Molukken goed snorkelen zonder te duiken?", a: "Ja. Bij Banda en Nusalaut liggen riffen dicht onder de kust. Neem een eigen masker mee; huren kan niet overal." },
    ],
    links: [
      { label: "Banda-eilanden", href: "/eilanden/banda" },
      { label: "Ambon", href: "/eilanden/ambon" },
      { label: "Morotai", href: "/eilanden/morotai" },
      { label: "Meer experiences", href: "/experiences" },
    ],
  },
  {
    slug: "rondreis-molukken",
    title: "Eilandhoppen op de Molukken: routes voor 2 en 3 weken",
    metaTitle: "Rondreis Molukken: eilandhoppen in 2 of 3 weken",
    description: "Drie routes door de Molukken: twee weken Ambon, Banda en Saparua, drie weken met Seram of Kei, of juist het noorden. Met tips voor boten en speling.",
    category: "Routes",
    intro: "Minder eilanden, meer tijd. Drie routes die ruimte laten voor een gemiste boot en een extra duik.",
    image: "haven",
    published: "2026-12-21",
    sections: [
      { heading: "Twee weken: Ambon, Banda en Saparua", body: ["Dag 1 en 2: reis naar Ambon. Dag 3 en 4: bijkomen, rujak eten op Natsepa en de stad in. Dag 5 tot en met 9: Banda, met tijd voor Fort Belgica, de nootmuskaattuinen en het rif.", "Dag 10 tot en met 12: Saparua. Dag 13: terug naar Ambon. Dag 14: vlucht naar huis. Vaart de boot naar Banda op andere dagen, draai de volgorde dan om."] },
      { heading: "Drie weken: voeg Seram of Kei toe", body: ["Hou je van bergen en regenwoud, ga dan vier of vijf nachten naar de noordkust van Seram en slaap boven de baai bij Sawai.", "Wil je vooral strand, vlieg dan vanaf Ambon naar de Kei-eilanden. Kies één van de twee. Allebei kan, maar dan ben je veel aan het reizen."] },
      { heading: "Het noorden: Ternate, Tidore en Halmahera", body: ["Begin met drie nachten op Ternate en maak een dagtocht rond Tidore. Vaar daarna naar Halmahera voor regenwoud en paradijsvogels.", "Heb je drie weken, voeg dan Morotai toe voor zandbanken en wrakken. Combineer het noorden liever niet met Banda: dat kost je dagen."] },
      { heading: "Zo houd je het ontspannen", body: ["Plan na elke boot een dag zonder vaste afspraken. Zorg dat je minstens één nacht voor je terugvlucht weer op Ambon of Ternate bent.", "Neem genoeg contant geld mee naar de kleine eilanden. Geldautomaten zijn daar schaars en werken niet altijd."] },
    ],
    faq: [
      { q: "Hoeveel dagen heb je nodig voor de Molukken?", a: "Twee weken is een goed minimum, omdat de heen- en terugreis samen al zo'n drie tot vier dagen kosten. Met drie weken reis je rustiger." },
      { q: "Kun je de Molukken op eigen houtje bezoeken?", a: "Ja, als je flexibel bent. Een paar woorden Indonesisch helpen. Voor trektochten, vulkanen en vogels ga je met een lokale gids." },
      { q: "Kun je hier een rondreis boeken?", a: "Nog niet. Je kunt ons wel een vraag over je reis stellen via de contactpagina." },
    ],
    links: [
      { label: "Banda-eilanden", href: "/eilanden/banda" },
      { label: "Saparua & Lease", href: "/eilanden/saparua" },
      { label: "Seram", href: "/eilanden/seram" },
      { label: "Stel je reisvraag", href: "/contact" },
    ],
  },
  {
    slug: "hoe-kom-je-op-de-molukken",
    title: "Hoe kom je op de Molukken? Van Schiphol naar Ambon",
    metaTitle: "Vliegen naar de Molukken: zo kom je er",
    description: "Er gaan geen rechtstreekse vluchten van Nederland naar Ambon. Lees hoe je via Jakarta of Makassar reist, hoe je verder vaart en welk visum je nodig hebt.",
    category: "Praktisch",
    intro: "Je bent al snel meer dan een etmaal onderweg. Met een slimme overstap begint je reis een stuk ontspannener.",
    image: "aankomst",
    published: "2026-12-21",
    sections: [
      { heading: "Eerst naar Jakarta, dan naar Ambon", body: ["Er zijn geen rechtstreekse vluchten van Nederland naar de Molukken. De meeste reizigers vliegen naar Jakarta en stappen daar over op een binnenlandse vlucht naar Ambon (AMQ), rechtstreeks of via Makassar.", "Reken van deur tot deur op meer dan 24 uur. Staan je vluchten op losse tickets, neem dan ruim de tijd voor de overstap of slaap een nacht in Jakarta of Makassar."] },
      { heading: "Naar het noorden: vlieg op Ternate", body: ["Wil je naar Ternate, Tidore, Halmahera of Morotai, dan is Ternate (TTE) je beginpunt. Ook daar vlieg je via Jakarta of Makassar heen."] },
      { heading: "Verder met boot of klein vliegtuig", body: ["Vanuit de haven van Tulehu op Ambon varen boten naar Saparua en Seram. Naar de Kei-eilanden vlieg je van Ambon naar Langgur (LUV).", "Naar Banda vaar je met een snelle boot, in ongeveer vijf tot zes uur, of met een groot passagiersschip van Pelni. Dat laatste duurt veel langer. Vertrekdagen en havens wisselen, en bij hoge golven gaat een afvaart soms niet door. Vraag het schema na bij je verblijf op Banda Neira."] },
      { heading: "Visum en paspoort", body: ["Nederlanders hebben voor Indonesië een visum nodig. Voor een vakantie kan dat meestal bij aankomst op de grote internationale luchthavens, of vooraf online. Dit visum is 30 dagen geldig en je kunt het één keer met 30 dagen verlengen.", "Je paspoort moet bij aankomst nog minstens zes maanden geldig zijn. Regels veranderen: controleer ze vlak voor je boekt en nog eens voor vertrek op Nederlandwereldwijd.nl."] },
      { heading: "Gezondheid", body: ["Vraag op tijd advies bij de GGD of een vaccinatiebureau, ook over malaria. Vertel daarbij precies welke eilanden je bezoekt."] },
    ],
    faq: [
      { q: "Kun je rechtstreeks van Amsterdam naar Ambon vliegen?", a: "Nee. Je stapt minstens één keer over, meestal in Jakarta." },
      { q: "Hoelang duurt de reis naar de Molukken?", a: "Reken op meer dan 24 uur naar Ambon, afhankelijk van je overstappen. Reis je door naar een ander eiland, dan komt daar vaak nog een dag bij." },
      { q: "Vliegt er een vliegtuig naar Banda?", a: "Er ligt een klein vliegveld op Banda Neira, maar vluchten zijn beperkt en onzeker. Bouw je reis daarom niet op die vlucht." },
    ],
    links: [
      { label: "Vervoer op de eilanden", href: "/vervoer" },
      { label: "De beste reistijd", href: "/journal/beste-reistijd-molukken" },
      { label: "Route voor 2 of 3 weken", href: "/journal/rondreis-molukken" },
    ],
  },
  {
    slug: "beste-reistijd-molukken",
    title: "Wanneer ga je? De beste reistijd voor de Molukken",
    category: "Praktisch",
    intro: "Terwijl het op Ambon regent, schijnt op een ander eiland misschien net de zon. De seizoenen verschillen hier per gebied.",
    image: "boot",
    published: "2026-12-21",
    sections: [
      { heading: "Ambon, Saparua en Seram: ga in onze winter", body: ["Op Ambon, Saparua en Seram valt de meeste regen grofweg tussen mei en augustus. Dat is precies de periode waarin een groot deel van Indonesië juist droog is.", "Van oktober tot en met maart is het op Ambon doorgaans droger. Een bui kan altijd vallen, maar is vaak kort."] },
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
