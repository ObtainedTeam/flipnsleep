import { VARIANTS } from './data/variants';
// flip'nsleep — productdata.
// Kussen: één product met twee bundels (prijsladder goedgekeurd 21 juli 2026).
// Daarnaast drie variantproducten (weighted blanket, bamboe lakenset, cooling
// comforter), elk met maten en kleuren — zelfde vorm als de bugaway-producten
// zodat de PDP/dispatcher hetzelfde patroon kan volgen.
// Alle foto's op vaste bestandsnamen in /public/images zodat beelden zonder
// codewijziging vervangbaar zijn.

export const IMG = {
  front: "/images/pillow-front.webp",
  frontCut: "/images/pillow-front-cut.webp",
  filling: "/images/pillow-filling.webp",
  night: "/images/pillow-night.webp",
  falling: "/images/pillow-falling.webp",
  bed: "/images/pillow-bed.webp",
  // Nieuwe kussenfoto's — cover-herontwerp, transparante achtergrond.
  coverFront: "/images/pillow-cover-front.webp",
  coverBack: "/images/pillow-cover-back.webp",
  coverDuo: "/images/pillow-cover-duo.webp",
  coverInside: "/images/pillow-cover-inside.webp",
  heroBg: "/images/hero-bg.jpg",
  heroPoster: "/images/hero-poster.webp",
  sliderBg: "/images/slider-bg.jpg",
  randomPillow: "/images/random-pillow.png",
  logoFull: "/images/logo-contra-full.png",
  logoDark: "/images/logo-dark-full.png",
  logoMark: "/images/logo-mark.png",
  iconStar: "/images/icon-star.png",
  weightedHero: "/images/weighted-hero.webp",
  comforterHero: "/images/comforter-hero.webp",
  tileBlankets: "/images/tile-blankets.webp",
  tileComforters: "/images/tile-comforters.webp",
  tileSilk: "/images/tile-silk.webp",
  tileToppers: "/images/tile-toppers.webp",
  standardPillowSweaty: "/images/standard-pillow-sweaty.webp",
  flipCool: "/images/flip-cool.webp",
  flipWarm: "/images/flip-warm.webp",
  ugc1: "/images/ugc-1.webp",
  ugc2: "/images/ugc-2.webp",
  ugc3: "/images/ugc-3.webp",
  ugc4: "/images/ugc-4.webp",
  // Redesign nov 2026: uitsnedes uit de productfoto's en de laagbeelden.
  specialModel: "/images/special-model.webp",
  step1: "/images/step-1.webp",
  step2: "/images/step-2.webp",
  step3: "/images/step-3.webp",
};

// Intrinsieke afmetingen van elke afbeelding (voor width/height-attributen,
// zodat de browser de verhouding kent voordat het bestand geladen is).
export const IMG_DIM = {
  "/images/mask-box-open.webp": [1600, 1600],
  "/images/mask-flat-black.webp": [1400, 594],
  "/images/mask-flat-blue.webp": [1400, 594],
  "/images/mask-flat-gray.webp": [1400, 594],
  "/images/mask-flat-pink.webp": [1400, 594],
  "/images/mask-photo-feat.webp": [1400, 1400],
  "/images/mask-photo-fit.webp": [1400, 1400],
  "/images/mask-photo-move.webp": [1400, 1400],
  "/images/mask-photo-stay.webp": [1400, 1400],
  "/images/mask-photo-wash.webp": [1400, 1400],
  "/images/pillow-box-back.webp": [1600, 1600],
  "/images/bamboo-sheets-1.webp": [800, 800],
  "/images/bamboo-sheets-2.webp": [800, 800],
  "/images/bamboo-sheets-3.webp": [800, 800],
  "/images/bamboo-sheets-4.webp": [800, 800],
  "/images/bamboo-sheets-5.webp": [800, 800],
  "/images/bamboo-sheets-6.webp": [800, 800],
  "/images/comforter-1.webp": [800, 800],
  "/images/comforter-2.webp": [800, 800],
  "/images/comforter-3.webp": [800, 800],
  "/images/comforter-4.webp": [800, 800],
  "/images/comforter-5.webp": [800, 800],
  "/images/comforter-hero.webp": [500, 460],
  "/images/flip-cool.webp": [1500, 1103],
  "/images/flip-warm.webp": [1500, 1181],
  "/images/hero-bg.jpg": [391, 453],
  "/images/hero-poster.webp": [1080, 1080],
  "/images/hero-poster-720.webp": [720, 720],
  "/images/icon-star.png": [13, 12],
  "/images/logo-contra-full.png": [888, 220],
  "/images/logo-dark-full.png": [888, 220],
  "/images/logo-mark.png": [459, 590],
  "/images/pillow-bed.webp": [1600, 1233],
  "/images/pillow-cover-back.webp": [1500, 1181],
  "/images/pillow-cover-duo.webp": [1700, 1364],
  "/images/pillow-cover-front.webp": [1500, 1103],
  "/images/pillow-cover-inside.webp": [1500, 1389],
  "/images/pillow-falling.webp": [1600, 1233],
  "/images/pillow-filling.webp": [1600, 1610],
  "/images/pillow-front-cut.webp": [1200, 835],
  "/images/pillow-front.webp": [1600, 1233],
  "/images/pillow-night.webp": [1600, 1233],
  "/images/random-pillow.png": [160, 149],
  "/images/slider-bg.jpg": [391, 453],
  "/images/standard-pillow-sweaty.webp": [500, 500],
  "/images/tile-blankets.webp": [500, 500],
  "/images/tile-comforters.webp": [500, 500],
  "/images/tile-silk.webp": [500, 500],
  "/images/tile-toppers.webp": [500, 500],
  "/images/ugc-1.webp": [540, 960],
  "/images/ugc-2.webp": [540, 960],
  "/images/ugc-3.webp": [540, 960],
  "/images/ugc-4.webp": [540, 960],
  "/images/weighted-1.webp": [750, 750],
  "/images/weighted-2.webp": [750, 750],
  "/images/weighted-4.webp": [750, 750],
  "/images/weighted-5.webp": [1300, 1201],
  "/images/gallery-compare.webp": [1600, 1600],
  "/images/gallery-flip.webp": [1600, 1600],
  "/images/gallery-hero.webp": [1600, 1600],
  "/images/gallery-size.webp": [1600, 1600],
  "/images/gallery-special.webp": [1600, 1600],
  "/images/gallery-steps.webp": [1600, 1600],
  "/images/gallery-wash.webp": [1600, 1600],
  "/images/weighted-hero.webp": [500, 415],
  "/images/special-model.webp": [800, 1701],
  "/images/step-1.webp": [600, 860],
  "/images/step-2.webp": [600, 860],
  "/images/step-3.webp": [600, 862],
  "/images/mask-box-bed.webp": [1600, 1600],
  "/images/mask-box-closed.webp": [1600, 1600],
  "/images/mask-box-wrapper.webp": [1600, 1600],
  "/images/mask-colors.webp": [1600, 1600],
  "/images/mask-features.webp": [1600, 1600],
  "/images/mask-hero-black.webp": [1600, 1600],
  "/images/mask-hero-blue.webp": [1600, 1600],
  "/images/mask-hero-gray.webp": [1600, 1600],
  "/images/mask-hero-pink.webp": [1600, 1600],
  "/images/mask-machine-washable.webp": [1600, 1600],
  "/images/mask-move-freely.webp": [1600, 1600],
  "/images/mask-secure-fit.webp": [1600, 1600],
  "/images/mask-stays-put.webp": [1600, 1600],
  "/images/mask-two-sides.webp": [1600, 1600],
  "/images/mask-us-vs-them.webp": [1600, 1600],
  "/images/pillow-box-closed.webp": [1600, 1600],
  "/images/pillow-box-open.webp": [1600, 1600],
  "/images/pillow-box-unboxing.webp": [1600, 1600],
};
// Gebruik: <img src={src} {...dim(src)} />
export const dim = (src) => {
  const d = IMG_DIM[src];
  return d ? { width: d[0], height: d[1] } : {};
};

// srcset/sizes voor afbeeldingen met kleinere varianten (scripts/gen-variants.py).
// Gebruik: <img src={src} {...dim(src)} {...rs(src, '(max-width: 759px) 80vw, 480px')} />
export const rs = (src, sizes = '100vw') => {
  if (!VARIANTS.has(src)) return {};
  const base = src.replace(/\.\w+$/, '');
  const w = (IMG_DIM[src] || [1500])[0];
  return { srcSet: `${base}-480.webp 480w, ${base}-960.webp 960w, ${src} ${w}w`, sizes };
};

export const PRODUCT = {
  id: "signature-cold-pillow",
  name: "Signature Cold Pillow",
  tagline: "The adjustable pillow that finally fits your head.",
  desc: "Dual-sided and fully adjustable. A cool-touch side for warm nights, a soft bamboo side for winter, and shredded memory foam that breathes instead of baking under your head. Take out a few handfuls until the height fits your sleeping position exactly.",
  // Ankerprijs per kussen — doorgestreept naast elk aanbod.
  anchorPerPillow: { usd: 109.99, cad: 151 },
  images: [IMG.coverFront, IMG.coverDuo, IMG.coverInside, IMG.coverBack],
  // Productfoto's op de kussenpagina (vierkant, met tekst in beeld): [bestand, alt-tekst].
  gallery: [
    ["/images/gallery-hero.webp", "Signature Cold Pillow, front and back: a cool-touch side and a soft bamboo side, with a washable cover, 100-night trial and 2-year warranty"],
    ["/images/gallery-flip.webp", "Two sides, one pillow: a cool-touch side for warm nights and a soft bamboo side for colder nights"],
    ["/images/gallery-compare.webp", "flip'nsleep compared with an ordinary pillow: flip-to-cool side, adjustable height, breathable foam, washable cover, 100-night trial"],
    ["/images/gallery-special.webp", "What makes it special: flip to cool, adjustable fill, breathable shredded foam, washable cover, OEKO-TEX Standard 100 and CertiPUR-US"],
    ["/images/gallery-wash.webp", "The cover comes off and goes in the washing machine at 40°C / 104°F; the foam stays out"],
    ["/images/gallery-size.webp", "Size guide: 50 cm by 76 cm (20 in by 30 in), US standard size with a removable cover"],
    ["/images/gallery-steps.webp", "Ready in 3 steps: unpack and fluff, take out a few handfuls of foam, sleep on it"],
    ["/images/pillow-box-open.webp", "The Signature Cold Pillow rolled up in its open box: cool side up, sweet dreams"],
    ["/images/pillow-box-unboxing.webp", "A woman holding the Signature Cold Pillow box"],
    ["/images/pillow-box-closed.webp", "The Signature Cold Pillow box: flip to the cool side"],
  ],
  usps: [
    "50 × 76 cm (20 × 30 in), shredded memory foam filling",
    "Adjust the filling to your sleeping position",
    "Dual-sided: cool-touch and soft bamboo",
    "Removable, machine-washable outer cover",
  ],
  specs: [
    ["Size", "50 × 76 cm (20 × 30 in, US standard)"],
    ["Filling", "Recycled shredded memory foam, 35–40D"],
    ["Cool side", "Cool-touch fabric, tested Q-max cooling value 0.26"],
    ["Cozy side", "Soft bamboo fiber fabric"],
    ["Cover", "Removable and machine-washable at 40°C / 104°F (do not wash the foam)"],
    ["Certifications", "OEKO-TEX Standard 100 and CertiPUR-US certified foam"],
  ],
};

export const BUNDLES = [
  {
    id: "1p1",
    label: "2 pillows (buy 1, get 1 free)",
    short: "Buy 1, Get 1 Free",
    pillows: 2,
    prices: { usd: 109.99, cad: 151 },
    compareAt: { usd: 219.98, cad: 299.98 },
    blurb: "One for you, one on us. Our signature deal.",
    image: IMG.coverFront,
  },
  {
    id: "2p2",
    label: "4 pillows (buy 2, get 2 free)",
    short: "Buy 2, Get 2 Free",
    pillows: 4,
    prices: { usd: 189.99, cad: 260 },
    compareAt: { usd: 439.96, cad: 599.96 },
    blurb: "For both sides of the bed, and the guest room.",
    image: IMG.coverFront,
  },
];

// Losse optie: 1 kussen. Staat apart van BUNDLES omdat hij pas zichtbaar wordt
// als de Shopify-variant bestaat (zie singlePillowLive in shopify.js).
// CAD volgens de vaste regel: USD x 1,365, omhoog afgerond op hele dollars.
export const SINGLE = {
  id: "1p",
  label: "1 pillow",
  short: "1 pillow",
  pillows: 1,
  prices: { usd: 79.99, cad: 110 },
  compareAt: { usd: 109.99, cad: 151 },
  blurb: "Just the one, for your side of the bed.",
  image: IMG.coverFront,
};

// Gratis cadeaus bij elke kussenbestelling (zie GIFT_VARIANT_IDS in shopify.js).
export const GIFTS = [
  { id: "filling", name: "500 g extra filling", note: "One bag per pillow, top up the height whenever you like", value: { usd: 14.99, cad: 21 }, icon: "feather", perPillow: true },
  { id: "mask", name: "Signature Sleep Mask", note: "Silky-soft satin, fully adjustable, no hair pulling. In Baby Blue", value: { usd: 29.99, cad: 41 }, icon: "moon", img: "/images/gift-sleep-mask-160.webp", minPillows: 2 },
];

export const bundleById = (id) => [SINGLE, ...BUNDLES].find(b => b.id === id);

/* ============================================================
   VARIANTPRODUCTEN, maat + kleur (zelfde vorm als bugaway).
   Prijzen region-aware {usd, cad}. compareAt = doorstreepprijs.
   Kleurnamen afgeleid van de Alibaba-kleurcodes.
   Specs zijn ingevuld uit de leverancierdata; regels met "confirm"
   nog te bevestigen tegen het carelabel voordat het product live gaat.
   ============================================================ */

export const products = [
  {
    id: "cooling-weighted-blanket",
    name: "Cloudweight Weighted Blanket",
    category: "BLANKETS",
    tagline: "Deep, even weight that settles you, without the heat.",
    prices: { usd: 89.99, cad: 123 },
    compareAt: { usd: 119.99, cad: 164 },
    badge: "New",
    colors: ["Graphite"],
    colorHex: ["#4A4855"],
    sizes: ["Twin", "Queen", "King", "Super King"],
    sizeInfo: {
      "Twin": "135 \u00d7 200 cm \u00b7 7 kg (\u224815 lb)",
      "Queen": "150 \u00d7 200 cm \u00b7 9 kg (\u224820 lb)",
      "King": "200 \u00d7 200 cm \u00b7 11 kg (\u224824 lb)",
      "Super King": "200 \u00d7 200 cm \u00b7 13 kg (\u224829 lb)",
    },
    desc: "A cooling weighted blanket with a bamboo-viscose cover and evenly distributed glass micro-beads. The gentle, grounding weight of a hug, in a breathable fabric that doesn't trap heat.",
    longDesc: `A cooling weighted blanket with a bamboo-viscose cover and evenly distributed glass micro-beads. It gives you the gentle, grounding weight of a hug in a breathable fabric that doesn't trap heat, so you stay settled without overheating. The beads are quilted into small, even squares that keep the weight spread edge to edge, with no shifting and no lumps. Use it over your duvet or on its own. Free shipping across the US and Canada, a 100-night trial and a 2-year warranty.`,
    features: [
      "Bamboo-viscose cover, soft, breathable and cool to the touch",
      "Evenly distributed glass micro-beads (0.8 to 2.5 mm)",
      "Small-square quilting keeps the weight even and silent",
      "Grounding weight without trapping heat",
      "Machine washable on a gentle cold cycle",
    ],
    specs: [
      ["Cover", "Viscose derived from bamboo"],
      ["Fill", "Hypoallergenic glass micro-beads (0.8 to 2.5 mm)"],
      ["Construction", "Small-square quilting for even weight distribution"],
      ["Sizes", "Twin, Queen, King, Super King"],
      ["Care", "Machine wash gentle, cold; air dry"], // confirm tegen carelabel
      ["Country of origin", "China"],
    ],
    highlights: [
      { icon: "🌬️", label: "Breathable", sub: "Bamboo-viscose cover" },
      { icon: "🫧", label: "Even weight", sub: "No shifting beads" },
      { icon: "🌙", label: "100-night trial", sub: "Risk-free" },
    ],
    faq: [
      ["How heavy is it, and which size should I pick?", "Twin is 7 kg (about 15 lb), Queen 9 kg (about 20 lb), King 11 kg (about 24 lb) and Super King 13 kg (about 29 lb). A common rule of thumb is a blanket of roughly 10% of your body weight, but comfort is personal: if you're between two, the lighter one is the easier start."],
      ["Will a weighted blanket make me hot?", "It's designed not to. The cover is bamboo viscose, which breathes and feels cool to the touch, and the glass micro-beads don't hold heat the way a thick fill does. It's still a blanket, so in a very warm room many people use it on its own instead of on top of a duvet."],
      ["Do the beads shift or make noise?", "The beads are quilted into small squares, so the weight stays spread edge to edge and doesn't pool at one end. Glass micro-beads are fine and quiet compared with plastic pellets."],
      ["How do I wash it?", "Machine wash on a gentle, cold cycle and air dry. Because of the weight, the larger sizes are easier to wash in a large-capacity or laundromat machine. Always check the care label on your blanket."],
      ["What are the dimensions?", "Twin is 135 \u00d7 200 cm, Queen 150 \u00d7 200 cm, King and Super King are both 200 \u00d7 200 cm; the Super King is the heavier option of that size."],
      ["What if it isn't right for me?", "You have 100 nights to try it. If it's not for you, contact us and return it for free for a full refund. It's also covered by our 2-year warranty."],
    ],
    useCases: ["Warm bedrooms", "Over your duvet", "Evening wind-down", "Guest room", "Movie nights"],
    images: [
      "/images/weighted-hero.webp",
      "/images/weighted-1.webp",
      "/images/weighted-2.webp",
      "/images/weighted-4.webp",
      "/images/weighted-5.webp",
    ],
  },
  {
    id: "bamboo-sheet-set",
    name: "Breeze Bamboo Sheet Set",
    category: "BEDDING",
    tagline: "Silky 400-thread-count bamboo that sleeps cool all night.",
    prices: { usd: 119.99, cad: 164 },
    compareAt: { usd: 159.99, cad: 219 },
    badge: "New",
    colors: ["Sage", "Cloud White", "Dove Grey", "Blush", "Midnight Black"],
    colorHex: ["#9AD6A0", "#F4F4EF", "#D3D3D3", "#F3C0CB", "#1b1b1b"],
    sizes: ["Twin", "Queen", "King", "Super King"],
    desc: "A four-piece sheet set woven from 100% bamboo viscose at 400 thread count. Silky, breathable and temperature-regulating, with a deep-pocket fitted sheet that actually stays put.",
    longDesc: `A four-piece set woven from 100% bamboo viscose at 400 thread count: silky, breathable and temperature-regulating. The weave stays cool against the skin and wicks away moisture, so you spend less of the night flipping to the cold side. You get a flat sheet, a deep-pocket fitted sheet and two pillowcases, with 16-inch pockets and a 360-degree wrap that grips the mattress and stays put. Free shipping across the US and Canada, a 100-night trial and a 2-year warranty.`,
    features: [
      "100% bamboo viscose at 400 thread count",
      "Breathable and moisture-wicking for hot sleepers",
      "Four pieces: flat sheet, fitted sheet and two pillowcases",
      "16-inch deep-pocket fitted sheet with a 360-degree elastic wrap",
      "OEKO-TEX Standard 100 certified",
    ],
    specs: [
      ["Material", "100% bamboo viscose"],
      ["Thread count", "400 TC"],
      ["Set includes", "1 flat sheet, 1 fitted sheet, 2 pillowcases"],
      ["Fitted sheet", "16-inch deep pockets, 360° elastic wrap"],
      ["Sizes", "Twin, Queen, King, Super King"],
      ["Certifications", "OEKO-TEX Standard 100"],
      ["Care", "Machine wash cold, gentle; tumble dry low"],
      ["Country of origin", "China"],
    ],
    highlights: [
      { icon: "🎋", label: "Bamboo viscose", sub: "400 thread count" },
      { icon: "❄️", label: "Sleeps cool", sub: "Breathable weave" },
      { icon: "✅", label: "OEKO-TEX 100", sub: "Tested safe" },
    ],
    faq: [
      ["Will these sheets fit my mattress?", "The fitted sheet has 16-inch deep pockets and a 360-degree elastic wrap, so it fits most standard and deeper mattresses. Sizes are Twin, Queen, King and Super King."],
      ["Do bamboo sheets really sleep cooler?", "Bamboo viscose is breathable and moisture-wicking, so it feels cool and dry against the skin and doesn't cling when you're warm. It won't cool a hot room, but most hot sleepers notice the difference compared with heavier cotton or polyester."],
      ["What's in the set?", "One flat sheet, one deep-pocket fitted sheet and two pillowcases. The pillowcases fit the Signature Cold Pillow."],
      ["How do I wash them?", "Machine wash cold on a gentle cycle and tumble dry low. Skip bleach and fabric softener to keep the fabric silky. They get softer with every wash."],
      ["Will they shrink or pill?", "Washed cold and dried low, shrinkage is minimal. Very hot washes and high heat are what make bamboo fabric shrink or lose its sheen."],
      ["What if I don't like them?", "You have 100 nights to try them. Contact us for a free return and full refund, and they're covered by our 2-year warranty."],
    ],
    useCases: ["Hot sleepers", "All-season bedding", "Sensitive skin", "Guest room", "Gift"],
    images: [
      "/images/bamboo-sheets-1.webp",
      "/images/bamboo-sheets-5.webp",
      "/images/bamboo-sheets-3.webp",
      "/images/bamboo-sheets-6.webp",
      "/images/bamboo-sheets-2.webp",
      "/images/bamboo-sheets-4.webp",
    ],
  },
  {
    id: "cooling-comforter",
    name: "Arctic Air Cooling Comforter",
    category: "BEDDING",
    tagline: "A lightweight, double-sided cooling comforter for hot sleepers.",
    prices: { usd: 89.99, cad: 123 },
    compareAt: { usd: 119.99, cad: 164 },
    badge: "New",
    colors: ["Stone Grey", "Ash", "Driftwood", "Glacier Blue"],
    colorHex: ["#858182", "#898791", "#B3ADA8", "#91B3C2"],
    sizes: ["Twin", "Queen", "King"],
    desc: "A lightweight all-season comforter with a 100% organic-cotton shell and a double-sided cool-tech finish. Breathable, moisture-wicking and made for people who sleep hot.",
    longDesc: `A lightweight, all-season comforter with a 100% organic-cotton shell and a double-sided cool-touch finish, so whichever way it lands it feels fresh. It's built for hot sleepers: the weave wicks moisture and lets heat escape instead of trapping it, and the light fill drapes softly without weighing you down. The surface resists pilling, snagging and fading, so it stays like new wash after wash. Pair it with the Breeze Bamboo Sheet Set for a bed that stays cool top to bottom. Free shipping across the US and Canada, a 100-night trial and a 2-year warranty.`,
    features: [
      "100% organic-cotton shell with a double-sided cool-tech finish",
      "Lightweight, all-season drape",
      "Moisture-wicking and breathable, built for hot sleepers",
      "Anti-pilling, anti-snagging and fade-resistant",
      "Machine washable",
    ],
    specs: [
      ["Shell", "100% organic cotton"],
      ["Finish", "Double-sided cool-touch, moisture-wicking, breathable"],
      ["Weight", "Lightweight fill (all-season)"],
      ["Sizes", "Twin (68 × 90 in), Queen (90 × 90 in), King (105 × 90 in)"],
      ["Durability", "Anti-pilling, anti-snagging, fade-resistant"],
      ["Care", "Machine wash cold, gentle; tumble dry low"],
      ["Country of origin", "China"],
    ],
    highlights: [
      { icon: "❄️", label: "Cool both sides", sub: "Fresh either way" },
      { icon: "🪶", label: "Lightweight", sub: "All-season drape" },
      { icon: "🌿", label: "Organic cotton", sub: "Breathable shell" },
    ],
    faq: [
      ["Is it warm enough for winter?", "It's a lightweight, all-season comforter. In a heated bedroom that's enough for most hot sleepers year round; if your bedroom gets genuinely cold, layer it with a throw or blanket on the coldest nights."],
      ["How does the cooling finish work?", "Both sides have a cool-touch finish on a breathable organic-cotton shell. It feels fresh when you get in and lets heat and moisture escape instead of trapping them, so you're less likely to wake up hot."],
      ["What size should I choose?", "Twin is 68 \u00d7 90 in, Queen 90 \u00d7 90 in and King 105 \u00d7 90 in. If you like extra drape over the sides, size up."],
      ["How do I wash it?", "Machine wash cold on a gentle cycle and tumble dry low. A larger machine gives it room to rinse properly. The shell resists pilling, snagging and fading."],
      ["Do I need a duvet cover?", "No, it's designed to be used as is. A breathable cover is fine if you prefer one, but it adds a layer between you and the cool-touch finish."],
      ["What if it's not for me?", "You have 100 nights to try it. Contact us for a free return and full refund. It's covered by our 2-year warranty."],
    ],
    useCases: ["Hot sleepers", "Summer nights", "All-season use", "Guest room", "Pair with sheets"],
    images: [
      "/images/comforter-hero.webp",
      "/images/comforter-2.webp",
      "/images/comforter-1.webp",
      "/images/comforter-3.webp",
      "/images/comforter-4.webp",
      "/images/comforter-5.webp",
    ],
  },
  {
    // Signature Sleep Mask: ook het gratis cadeau bij 1+1 en 2+2 (kleur Baby Blue).
    id: "signature-sleep-mask",
    name: "Signature Sleep Mask",
    category: "SLEEP MASKS",
    tagline: "A wide, silky band that blocks the light, not your hair.",
    prices: { usd: 29.99, cad: 41 },
    compareAt: null,
    badge: "New",
    colors: ["Baby Blue", "Pink", "Gray", "Black"],
    colorHex: ["#bcd9f2", "#f3c9d3", "#c9cdd4", "#22243a"],
    sizes: ["One size"],
    desc: "A wide, soft band that wraps all the way around your head and blocks up to 99% of light. No tight straps, no pressure on your eyes and no tangled hair. Flip it to the cool side on warm nights or the cozy side when it's colder.",
    longDesc: `A wide, soft band that wraps all the way around your head and blocks up to 99% of light. No tight straps, no pressure on your eyes and no tangled hair. Fasten it anywhere on the band for a fit that stays put all night, and flip it to the cool side on warm nights or the cozy side when it's colder. Smooth satin on one side, soft plush on the other, and it goes in the washing machine on a cold, gentle cycle. Free with every 1+1 and 2+2 Signature Cold Pillow bundle.`,
    features: [
      "Blocks up to 99% of light, for deeper, darker sleep",
      "Smooth, cool-touch satin that is gentle on skin and lashes",
      "Fully adjustable: self-fastening anywhere on the band, no tight straps",
      "Two sides: cool satin or cozy plush, you pick",
      "Machine washable on a cold, gentle cycle",
    ],
    specs: [
      ["Contents", "1 Signature Sleep Mask"],
      ["Size", "Approx. 72 × 12 cm (28 × 4.7 in), one size fits most"],
      ["Cool side", "Smooth satin"],
      ["Cozy side", "Soft plush"],
      ["Closure", "Self-fastening, adjustable to any size"],
      ["Colours", "Baby Blue, Pink, Gray, Black"],
      ["Care", "Wash in a laundry bag on a cold, gentle cycle (max. 30°C / 86°F) with similar colours. Do not bleach, tumble dry, iron or dry clean. Reshape and dry flat, away from direct heat"],
    ],
    highlights: [
      { icon: "🌙", label: "Blocks up to 99% of light", sub: "For deeper, darker sleep" },
      { icon: "〰️", label: "Smooth, cool-touch satin", sub: "Gentle on skin and lashes" },
      { icon: "🔁", label: "Fully adjustable", sub: "Self-fastening, no tight straps" },
      { icon: "↩️", label: "Two sides", sub: "Cool or cozy, you pick" },
      { icon: "🧺", label: "Machine washable", sub: "Cold, gentle cycle" },
    ],
    faq: [
      ["Will it pull my hair?", "No. There is no elastic and no thin strap. The wide band fastens to itself anywhere along its length, so it sits flat at the back of your head without tugging or tangling."],
      ["Does it press on my eyes?", "No. The band lies flat across your face instead of pushing cups into your eyes, so you can blink and there are no pressure points."],
      ["What's the difference between the two sides?", "One side is smooth satin that feels cool to the touch, for warm nights. The other side is soft plush with a cozy feel for colder nights. Turn it around whenever you like."],
      ["Will it fit my head?", "The band is about 72 × 12 cm (28 × 4.7 in) and fastens anywhere along its length, so one size fits most heads, from snug to loose."],
      ["How do I wash it?", "Put it in a laundry bag and wash it on a cold, gentle cycle (max. 30°C / 86°F) with similar colours. Do not bleach, tumble dry, iron or dry clean. Reshape it and let it dry flat, away from direct heat."],
      ["Is it included with the pillow deal?", "Yes. Every 1+1 and 2+2 Signature Cold Pillow bundle comes with a free Signature Sleep Mask in Baby Blue. Want another colour or a spare? You can order it here on its own."],
      ["What if it isn't right for me?", "You have 100 nights to try it. If it's not for you, contact us and return it for a full refund."],
    ],
    useCases: ["Side sleepers", "Daytime naps", "Travel", "Bright bedrooms", "Shift work"],
    freeWith: true,
    statsTitle: 'Made for darker nights',
    stats: [
      { value: 99, decimals: 0, suffix: '%', label: 'of light blocked' },
      { text: '2', label: 'sides: cool satin and cozy plush' },
      { value: 100, decimals: 0, label: 'nights to try it' },
    ],
    statsText: "A wide band instead of a thin strap: it blocks the light, stays flat at the back of your head and never tugs on your hair. Try it at home with plenty of time to decide.",
    images: [
      "/images/mask-hero-blue.webp",
      "/images/mask-features.webp",
      "/images/mask-two-sides.webp",
      "/images/mask-secure-fit.webp",
      "/images/mask-us-vs-them.webp",
      "/images/mask-stays-put.webp",
      "/images/mask-colors.webp",
      "/images/mask-machine-washable.webp",
      "/images/mask-move-freely.webp",
      "/images/mask-box-closed.webp",
      "/images/mask-box-wrapper.webp",
      "/images/mask-box-bed.webp",
    ],
    // Eerste galerijfoto per gekozen kleur.
    heroByColor: {
      "Baby Blue": "/images/mask-hero-blue.webp",
      "Pink": "/images/mask-hero-pink.webp",
      "Gray": "/images/mask-hero-gray.webp",
      "Black": "/images/mask-hero-black.webp",
    },
    alts: [
      "Signature Sleep Mask worn around the head: no hair pulling, silky-soft satin, fully adjustable, cool and cozy side",
      "What makes it special: blocks up to 99% of light, silky soft, fully adjustable, two sides, machine washable",
      "One mask, two sides: a smooth cool satin side and a soft cozy side",
      "360° secure fit: no tight straps, fastens anywhere on the band, stays on all night",
      "flip'nsleep compared with other masks: adjustable fit, blocks up to 99% of light, two sides, no elastic, machine washable",
      "Stays put all night: fastens flat at the back of the head, no slipping, no tugging, no pressure points",
      "Four colours: Baby Blue, Pink, Gray and Black",
      "Machine washable on a cold, gentle cycle, air dry",
      "Move freely: the mask stays in place on your back, side and stomach",
      "The Signature Sleep Mask box",
      "The mask wrapped inside its drawer box",
      "The Signature Sleep Mask box on a bed",
    ],
  },
];

export const productById = (id) => products.find(p => p.id === id);

// Echte klantreviews. Leeg tot de eerste geverifieerde reviews binnen zijn;
// de reviewsectie toont dan automatisch de eerlijke launch-variant.
export const REVIEWS = [];

// Video-rij op Home ("Sleep better with flip'nsleep"). Posters zijn stills uit
// de hero-video als placeholder. Zodra Thomas de echte video's levert: zet
// `src` op het mp4-pad en de kaart opent een modal met de video.
export const UGC_VIDEOS = [
  { poster: IMG.ugc1, caption: "The cool side, explained", src: null },
  { poster: IMG.ugc2, caption: "Adjusting the fill", src: null },
  { poster: IMG.ugc3, caption: "Flip it at 3 AM", src: null },
  { poster: IMG.ugc4, caption: "Unboxing", src: null },
];

export const FAQ_ITEMS = [
  ["Does it stay cool all night?", "Honestly: the cool-touch side feels cool the moment you touch it, and because the foam is shredded it sheds heat instead of trapping it, so it doesn't warm up and hold like a solid pillow. It won't stay ice-cold for eight hours, no cool-touch pillow does. Flip it for a fresh cool side, and a breathable pillowcase helps."],
  ["How is this different from a cheap cooling pillow?", "It's adjustable, dual-sided, breathable and certified, and you get two for the price of one. Most cheap cooling pillows are a fixed loft with a cool side only."],
  ["Will it go flat?", "Shredded memory foam holds its loft, and you can fluff it or top it up with a spare bag of filling if you ever want it fuller again."],
  ["What size is it, and will it fit my pillowcase?", "20 \u00d7 30 in (50 \u00d7 76 cm). It fits a standard or queen pillowcase."],
  ["Firm or soft: which is it?", "Your choice. Take filling out for a softer, flatter pillow, leave it in for firmer and taller. Most side sleepers keep more in, stomach sleepers take more out."],
  ["How does the 100-night trial work?", "Sleep on it for up to 100 nights. Not sleeping cooler? Contact us, ship it back for free and receive a full refund."],
  ["How do I adjust the pillow?", "Unzip the inner cover and add or remove filling until the height matches your sleeping position. Side sleepers usually keep more filling, stomach sleepers less."],
  ["Is the cover washable?", "Yes, the outer cover zips off and is machine-washable at 40\u00b0C / 104\u00b0F. The foam core itself should not be washed."],
  ["What if the cool side is too cold in winter?", "Just flip it. The other side is soft bamboo fabric, made for colder nights."],
  ["Shipping and returns?", "Free both ways across the United States and Canada, within the 100-night trial. Orders placed before 11 PM ET ship the same business day and you'll receive tracking as soon as it leaves the warehouse."],
  ["What warranty do I get?", "Every flip'nsleep product comes with a 2-year warranty on materials and workmanship, on top of the 100-night trial. If anything fails within two years, we repair, replace or refund it."],
  ["Is the foam safe?", "The foam is CertiPUR-US certified (no PBDE/TDCPP/TCEP flame retardants, no heavy metals, low VOC) and the fabrics are OEKO-TEX Standard 100 certified."],
];
