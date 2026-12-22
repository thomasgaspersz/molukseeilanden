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
    prompt: "A small modern villa of smooth pale concrete and warm teak in a lush tropical garden: covered terrace with a wide daybed with cream linen cushions, slatted teak shutters, a long turquoise plunge pool in the foreground, a few large banana plants and frangipani. Crisp clean architecture photography, calm uncluttered foliage, soft morning light, forested hill behind. No people." + BOHO,
  },
  "slow-mornings": {
    aspectRatio: "16:9",
    prompt: "An adult couple in their thirties, Indonesian woman and Indonesian man, in light linen shirts, laughing together over two iced coffees at a teak table of an open-air island café. Medium shot from the front, both heads fully in frame with room above, faces in the right two thirds, turquoise bay and palms softly out of focus behind, natural relaxed hands." + BOHO,
  },
  vervoer: {
    aspectRatio: "21:9",
    prompt: "Two adults with plain open-face helmets and loose cream linen clothes, long trousers, on two cream-coloured retro scooters without brand names, one with a woven basket, riding side by side slowly on a quiet palm-lined coastal road, seen from the front at a medium distance, full figures and scooters completely in frame in the right half, faces smiling and natural. Turquoise bay and white beach behind, green hills on the left, golden sunlight." + BOHO,
  },
  experiences: {
    aspectRatio: "16:9",
    prompt: "Underwater wide-angle photo of one adult snorkeller in a long-sleeved navy rash guard and swim leggings with mask, snorkel and fins, swimming horizontally and relaxed just below the surface, seen from the side at a distance of several metres, in the right half of the frame. Healthy colourful coral reef with small fish below, clear turquoise water, sun rays from above, anatomically natural pose.",
  },
  "golden-hour": {
    aspectRatio: "21:9",
    prompt: "Four adult friends in light linen summer clothes sitting around a simple teak table on a beach at sunset, talking and laughing, glasses with iced drinks and a plate of grilled fish on the table. Seen from a few metres away so all four are complete and clearly separated, each with natural arms and hands. Calm sea, a green volcanic cone island on the horizon, soft pink and orange sky." + BOHO,
  },
  // ---------- Eilanden: sfeerbeelden van het type landschap ----------
  ambon: {
    aspectRatio: "4:3",
    prompt: "A sunny whitewashed terrace with a rattan lounge chair, cream cushions and a parasol with fringe, overlooking a wide turquoise bay with small colourful wooden boats and forested green hills on the other side." + BOHO,
  },
  banda: {
    aspectRatio: "4:3",
    prompt: "A whitewashed waterfront terrace with a low cream linen daybed, rattan pendant lamp, terracotta pots and a small teak table with iced drinks, looking straight across a narrow calm deep blue strait at one perfectly cone-shaped green volcano island close by, a traditional wooden boat on the water, golden late afternoon light. No people." + BOHO,
  },
  kei: {
    aspectRatio: "4:3",
    prompt: "An endless almost empty beach with extremely fine powder-white sand and very shallow pale turquoise water, in the foreground one cream fringed parasol, a woven rug with linen cushions and a straw hat, leaning coconut palms and a wooden outrigger boat further along, bright sun." + BOHO,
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
    prompt: "An adult woman in a loose cream linen shirt and trousers and a straw hat sits relaxed on cream cushions on the bow of a beautiful traditional wooden boat with a cream canvas sunshade, seen from behind, sailing towards green volcanic islands over calm turquoise water, warm light." + BOHO,
  },
  nootmuskaat: {
    aspectRatio: "4:3",
    prompt: "Styled still life: freshly opened yellow nutmeg fruits with the dark seed wrapped in bright red mace in a shallow handmade cream ceramic bowl on natural linen, a few green leaves, a terracotta vase, white textured plaster wall behind, soft sunlight with palm shadows. No people." + BOHO,
  },
  tafel: {
    aspectRatio: "4:3",
    prompt: "Overhead view of a stylish long-lunch table by the sea: whole grilled fish on banana leaf with fresh tomato, lime and chilli sambal, a bowl of translucent sago porridge, yellow fish soup, greens and tropical fruit, on handmade cream ceramics with natural linen napkins and rattan placemats on pale weathered teak, hands of two adults reaching in naturally, dappled palm shade." + BOHO,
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
  // ---------- Artikelen ----------
  archipel: {
    aspectRatio: "16:9",
    prompt: "View from a high whitewashed terrace with a cream linen lounge sofa, rattan stool, terracotta pots and bougainvillea over a wide panorama of scattered green volcanic islands with pale reefs and white sandbanks in a blue tropical sea, bright morning light. No people." + BOHO,
  },
  aankomst: {
    aspectRatio: "16:9",
    prompt: "An adult couple in light linen clothes with straw hat and woven weekend bags walks from behind along a simple wooden jetty towards a white sand beach with a thatched whitewashed beach pavilion, palms and green volcanic hills, clear turquoise water on both sides, sunny." + BOHO,
  },
  haven: {
    aspectRatio: "16:9",
    prompt: "A beautiful traditional wooden island-hopping boat with cream canvas canopy, linen cushions and rattan details moored in shallow turquoise water beside a tiny white sandbank island with palms, four adult friends in linen clothes stepping ashore, more green islands on the horizon, sunny." + BOHO,
  },
  koraal: {
    aspectRatio: "16:9",
    prompt: "Drone view of an elegant wooden boat with a cream canvas sunshade anchored in crystal clear turquoise water above a visible coral reef, two adult snorkellers in long-sleeved swim shirts floating nearby, white sandbank at the edge, bright sun." + BOHO,
  },
  stranden: {
    aspectRatio: "16:9",
    prompt: "A dreamy secluded white sand cove with turquoise water between green rocky headlands, a driftwood and cream canvas shade structure with linen floor cushions, fringed parasols, woven lanterns and a low teak table with fresh coconuts, palms above, one adult couple in linen walking along the waterline far away, bright sun." + BOHO,
  },
  zonsondergang: {
    aspectRatio: "16:9",
    prompt: "Barefoot beach lounge at sunset: low teak tables with candles in glass lanterns, cream floor cushions and rattan poufs on white sand, strings of warm lights between palms, a few adult guests in linen chatting in the mid distance, calm sea and a green volcanic cone island in front of a glowing apricot sky." + BOHO,
  },
  // ---------- Duikplekken en locaties ----------
  "duiken-banda": {
    aspectRatio: "16:9",
    prompt: "Underwater wide-angle photo, natural blue-turquoise light, realistic equipment and anatomy, no visible brand names. One adult scuba diver in a black wetsuit with tank, regulator and fins hovers horizontally beside a slope of dark volcanic rock densely covered with healthy table corals and small orange and blue reef fish, sun rays from the surface above, open blue water on the left.",
  },
  "duiken-ambon": {
    aspectRatio: "16:9",
    prompt: "Three adult divers in black wetsuits rolled down to the waist over plain swim shirts sit laughing on the edge of a traditional wooden boat with cream canvas canopy, dive tanks neatly in a teak rack, woven bags and towels, a calm bay with green forested hills behind, warm morning sun." + BOHO,
  },
  "duiken-morotai": {
    aspectRatio: "16:9",
    prompt: "Underwater wide-angle photo, natural blue-turquoise light, realistic equipment and anatomy, no visible brand names. An old aircraft wreck from the 1940s, fuselage and one wing broken, resting on pale sand and overgrown with soft corals and sponges, a school of silver fish around it, one adult scuba diver at a respectful distance for scale, deep clear blue water, calm and solemn mood. No markings on the aircraft.",
  },
  "duiken-halmahera": {
    aspectRatio: "16:9",
    prompt: "Underwater wide-angle photo, natural blue-turquoise light, realistic equipment and anatomy, no visible brand names. Shallow tropical coral reef just below the surface at golden late afternoon, hard corals, seagrass and pale sand, small reef fish, sunbeams through the water, only reef and sea, no boats, no people, no sharks.",
  },
  "lease-eilanden": {
    aspectRatio: "16:9",
    prompt: "A tiny uninhabited island with fine white sand and leaning palms, a simple wooden boat with cream canvas sunshade at the waterline, a linen picnic cloth with fresh coconuts and snorkel masks in the shade, reef visible in shallow turquoise water, larger green island on the horizon. No people." + BOHO,
  },
  "sawai": {
    aspectRatio: "16:9",
    prompt: "Early morning on the wooden deck of a stilt bungalow above a calm emerald bay, rattan chair with cream cushion, coffee on a teak stool, a wooden ladder into clear water, more thatched stilt huts along the shore, towering jungle-covered limestone cliffs with soft mist. No people." + BOHO,
  },
  "kei-lagune": {
    aspectRatio: "16:9",
    prompt: "Seen from a slightly raised viewpoint: a wooden boat with cream canvas canopy and two adult travellers in linen glides into a hidden shallow turquoise lagoon between steep limestone rocks covered with green plants, pale sandy bottom visible, bright sun." + BOHO,
  },
  "ternate-kustweg": {
    aspectRatio: "16:9",
    prompt: "A quiet coastal road on a green volcanic island with black lava rocks by the sea, one cream retro scooter without brand name parked beside a small whitewashed roadside coffee terrace with rattan stools and a fringed parasol, across the strait a perfectly cone-shaped green volcano island and a smaller island in front of it, late afternoon sun. No people." + BOHO,
  },
  "banda-veranda": {
    aspectRatio: "16:9",
    prompt: "The wide whitewashed veranda of a restored colonial-era house with tall white columns, a terracotta tiled floor, antique teak planters chairs with cream linen cushions, rattan pendant lamp and potted palms, looking out over a small harbour to a steep green volcanic cone across the water, morning sun. No people." + BOHO,
  },
  "duikresort": {
    aspectRatio: "16:9",
    prompt: "A small eco dive resort at dawn: a long simple wooden jetty over calm clear turquoise water with a wooden dive boat moored at the end, dive tanks in a rack, a few thatched wooden bungalows with cream curtains among palms on the shore, forested hills behind. No people." + BOHO,
  },
  "strandhuisje": {
    aspectRatio: "16:9",
    prompt: "A simple charming wooden beach cottage with a veranda, cream linen curtains, a hammock and two rattan chairs, directly on a wide beach of powder-white sand under coconut palms, flat calm turquoise sea, late afternoon golden light. No people." + BOHO,
  },
  "reizen-molukken": {
    aspectRatio: "16:9",
    prompt: "Two adult travellers in linen with canvas weekend bags step from a small white speedboat onto a simple wooden jetty of a green tropical island, turquoise water, forested volcanic hills and a small white village behind, bright morning sun." + BOHO,
  },
  "vakantie-molukken": {
    aspectRatio: "16:9",
    prompt: "A woman in a cream linen dress and straw hat walks barefoot along the waterline of an empty white sand beach under leaning coconut palms, flat calm turquoise sea, small green islands on the horizon, soft late morning light." + BOHO,
  },
  eilandhoppen: {
    aspectRatio: "16:9",
    prompt: "Seen from the bow of a traditional wooden passenger boat with a cream canvas sun roof, gliding over deep blue water towards a chain of small green volcanic islands, two adult travellers in linen sit on the wooden bench looking ahead, bright sun, a few white clouds." + BOHO,
  },
  "hotel-ambon": {
    aspectRatio: "16:9",
    prompt: "A calm, light hotel room with white walls, teak furniture, crisp white bed with cream linen throw and rattan headboard, tall glass doors open onto a small balcony overlooking a wide green bay with a hilly coastal town and fishing boats, morning light. No people." + BOHO,
  },
  "resort-zee": {
    aspectRatio: "16:9",
    prompt: "A small tropical sea resort: a curved row of wooden bungalows on stilts with thatched roofs connected by a wooden boardwalk over shallow emerald water, rattan chairs on the decks, jungle-covered limestone cliffs behind, calm morning light. No people." + BOHO,
  },
  "villa-water": {
    aspectRatio: "16:9",
    prompt: "The private teak deck of an overwater villa on stilts: a cream linen daybed, a rattan lantern, steps leading straight down into clear turquoise water over a coral reef, mangroves and a small green island nearby, warm late afternoon light. No people." + BOHO,
  },
  strandvakantie: {
    aspectRatio: "16:9",
    prompt: "Two cream canvas beach chairs and a fringed parasol on a very long, empty beach of powder-white sand, gentle turquoise water lapping, coconut palms leaning over the sand, a woven straw bag and a fresh coconut, golden afternoon light. No people." + BOHO,
  },
  "ambon-rotspoort": {
    aspectRatio: "16:9",
    prompt: "A dramatic natural limestone rock arch standing in the sea just off a rocky tropical coast, waves washing through the opening, clear blue-green water, green vegetation on top of the rock, bright sun. A tiny adult traveller in linen stands at a safe distance on the rocks for scale." + BOHO,
  },
  snorkelen: {
    aspectRatio: "16:9",
    prompt: "Split-level view half above and half below the water surface: above, a small green island and a simple wooden boat with cream canopy; below, an adult snorkeler with mask and fins floats over a healthy shallow coral reef with colourful hard corals and small fish, crystal clear water, sun rays." + BOHO,
  },
  scooter: {
    aspectRatio: "16:9",
    prompt: "An adult traveller in a linen shirt wearing a proper helmet rides a cream retro scooter without brand name along a narrow winding coastal road between coconut palms and a turquoise bay, a small white church in a village ahead, green hills, bright sunny afternoon." + BOHO,
  },
  vakantiehuis: {
    aspectRatio: "16:9",
    prompt: "A simple whitewashed island house with a tin roof and a shady front veranda with rattan chairs and a wooden table with fruit and coffee, a small flower garden with frangipani, clove trees and a glimpse of a turquoise bay beyond a quiet village path, morning sun. No people." + BOHO,
  },
  dorp: {
    aspectRatio: "16:9",
    prompt: "A peaceful Moluccan coastal village street in morning sun: low whitewashed houses with tin roofs and small flower gardens, cloves drying on woven mats in front of a house, a simple white church tower, palms and breadfruit trees, a glimpse of a turquoise bay and a green island at the end of the street. No people.",
  },
};
