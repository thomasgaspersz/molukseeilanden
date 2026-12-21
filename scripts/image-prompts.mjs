// Beeldregie voor molukseeilanden.nl. `ref` = uitsnede [x, y, breedte, hoogte] uit references/homepage.png,
// die als referentie meegaat zodat het beeld het goedgekeurde ontwerp volgt.
export const STYLE =
  "Photorealistic premium travel-magazine photography, full-frame camera, natural sunlight, warm sunny editorial colour " +
  "grade with lush greens, turquoise water and cream tones, fine natural detail, real skin texture, no HDR look. " +
  "Absolutely no text, letters, logos, icons, user interface, borders, rounded corners or watermarks anywhere.";

const REF =
  "The attached image is a crop of a website mock-up. Recreate the underlying photograph as one clean, full-bleed image: " +
  "same scene, people, composition, light and colours, with ALL text, drawings and interface panels removed and the " +
  "covered areas filled in naturally. ";

// Bali/Ibiza-gevoel (wens van de eigenaar) in een herkenbaar Moluks landschap: vulkanen, kruidentuinen, koraalbaaien.
const BOHO =
  " Mood: relaxed Bali-meets-Ibiza boho-chic island lifestyle in the Moluccan islands of eastern Indonesia: whitewashed plaster, " +
  "natural teak, rattan, cream linen, terracotta, bright sunlight, clean and airy, aspirational boutique travel magazine. " +
  "No Balinese temples, no rice terraces, no Mediterranean buildings.";

export const images = {
  hero: {
    aspectRatio: "21:9",
    ref: [0, 76, 1568, 511],
    prompt:
      REF +
      "A smiling adult woman with tortoiseshell sunglasses and a loose cream linen shirt sits at a wooden table in the RIGHT " +
      "half of the frame (centred at about 68% of the width), with an iced coffee, a vintage camera without brand name and a woven bag. Her whole head " +
      "is inside the frame with some room above it. An open wooden beach bar with rattan lamps is behind her at the far right. Mid-left three friends relax on a " +
      "cream lounge sofa beside an infinity pool. The LEFT 40% is calm: dark leafy tree and palm in shade, blue sea, green " +
      "volcanic hills on the horizon, suitable for white headline text. The pool continues along the lower left.",
  },
  verblijven: {
    aspectRatio: "4:3",
    ref: [359, 645, 445, 344],
    prompt: REF + "A small modern concrete and teak pool villa in a tropical garden, daybed on the terrace, banana plants, turquoise plunge pool in the foreground.",
  },
  "slow-mornings": {
    aspectRatio: "16:9",
    ref: [817, 643, 316, 179],
    prompt: REF + "An adult man and woman, both with sunglasses and light linen clothes, laughing over iced coffee at an open-air island café. Heads fully in frame.",
  },
  vervoer: {
    aspectRatio: "21:9",
    ref: [1142, 645, 396, 178],
    prompt: REF + "Two adults with helmets ride retro scooters without brand names along a quiet winding coastal road, driving on the left, jungle hills and blue bay behind. The riders are in the right half.",
  },
  experiences: {
    aspectRatio: "16:9",
    ref: [817, 831, 291, 158],
    prompt: REF + "An adult snorkeller in a dark short-sleeved wetsuit with a diving mask glides through clear turquoise water above a healthy coral reef, sun rays from above. The snorkeller is in the right half.",
  },
  "golden-hour": {
    aspectRatio: "21:9",
    ref: [1118, 833, 419, 157],
    prompt: REF + "Four adult friends in light summer clothes at a wooden beach table with drinks at sunset, calm sea and pink-orange sky.",
  },
  // ---------- Eilanden: sfeerbeelden van het type landschap ----------
  ambon: {
    aspectRatio: "4:3",
    prompt: "A sunny whitewashed terrace with a rattan lounge chair, cream cushions and a parasol with fringe, overlooking a wide turquoise bay with small colourful wooden boats and forested green hills on the other side." + BOHO,
  },
  banda: {
    aspectRatio: "4:3",
    prompt: "A small perfectly cone-shaped green volcano island rising from a calm deep blue strait, seen from the water's edge, a traditional narrow Indonesian longboat in the foreground, clear shallow water with coral, late afternoon light.",
  },
  kei: {
    aspectRatio: "4:3",
    prompt: "An endless, almost empty beach with extremely fine powder-white sand, very shallow pale turquoise water, leaning coconut palms and a single wooden outrigger boat, bright midday light, eastern Indonesia.",
  },
  saparua: {
    aspectRatio: "4:3",
    prompt: "A sandy cove under clove trees and palms with a cream linen daybed and a low teak table with a woven basket of cloves in the foreground, clear turquoise water and a simple wooden jetty behind, bright morning sun." + BOHO,
  },
  seram: {
    aspectRatio: "4:3",
    prompt: "Simple but stylish wooden stilt bungalows with thatched roofs and cream curtains over a glowing clear emerald bay, towering rainforest-covered limestone cliffs behind, bright sunny blue sky, a wooden deck with two loungers." + BOHO,
  },
  ternate: {
    aspectRatio: "4:3",
    prompt: "A stylish open-air teak hillside deck with rattan stools and iced coffees looking out over two steep green volcanic cone islands across a narrow bright blue strait, clear sunny sky with a few small clouds." + BOHO,
  },
  halmahera: {
    aspectRatio: "4:3",
    prompt: "A turquoise jungle river mouth meeting a white sand beach and dense rainforest, two adults in light linen clothes paddling a wooden canoe, bright sunny light, seen from slightly above." + BOHO,
  },
  morotai: {
    aspectRatio: "4:3",
    prompt: "Drone view of two tiny uninhabited palm islands connected by a curved white sandbank at low tide, surrounded by gradients of turquoise and blue water, one small boat, sunny day.",
  },
  // ---------- Praktisch en journal ----------
  boot: {
    aspectRatio: "16:9",
    prompt: "View from the bow of a traditional wooden Indonesian passenger boat heading to green volcanic islands over a calm blue sea, an adult traveller in a linen shirt seen from behind with a canvas backpack, warm light.",
  },
  nootmuskaat: {
    aspectRatio: "4:3",
    prompt: "Close-up of freshly opened yellow nutmeg fruits showing the dark seed wrapped in bright red mace, in a woven basket on weathered wood, a few green leaves, soft window light.",
  },
  tafel: {
    aspectRatio: "4:3",
    prompt: "Overhead view of a shared Moluccan lunch on a wooden table: grilled fish with fresh sambal colo-colo with lime, tomato and chilli, papeda sago porridge, yellow fish soup, steamed greens, banana leaf, hands of two people reaching in, dappled sunlight.",
  },
  strandclub: {
    aspectRatio: "21:9",
    prompt: "Wide view of a small barefoot beach club on a white tropical beach: cream fringed parasols, low teak loungers with linen cushions, rattan lamps in the palms, turquoise lagoon and a green volcanic cone island on the horizon. A few adult guests in linen far away. The left third is calm sea and sky." + BOHO,
  },
  slaapkamer: {
    aspectRatio: "4:3",
    prompt: "Boutique island bedroom with curved white plaster walls, a canopy bed with sheer cream curtains, teak and rattan details, wide open doors to a palm garden and turquoise sea." + BOHO,
  },
  ontbijt: {
    aspectRatio: "4:3",
    prompt: "Floating-free terrace breakfast on a teak table beside a pool: tropical fruit, pancakes, coffee, fresh coconut, linen napkins, straw hat, hard morning sun with palm shadows, sea in the background. No people." + BOHO,
  },
};
