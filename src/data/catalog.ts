import type {
  Attar,
  Bottle,
  CartLine,
  Combo,
  DeliveryOption,
  Family,
  LargePrice,
  LargeSize,
  Level,
  MediaImage,
  Size,
  SmallSize,
} from './types';

const attarImage = (slug: string, alt: string, portrait = false): MediaImage => ({
  src: `/media/attars/${slug}-640.webp`,
  srcSet: `/media/attars/${slug}-400.webp 400w, /media/attars/${slug}-640.webp 640w, /media/attars/${slug}-1200.webp 1200w`,
  thumb: `/media/attars/thumbs/${slug}.webp`,
  width: portrait ? 1086 : 1200,
  height: portrait ? 1448 : 1200,
  alt,
});

const COMBO_IMAGE_HEIGHT: Record<Combo['slug'], number> = {
  regular: 788,
  premium: 788,
  elite: 1052,
  custom: 1050,
};

const comboImage = (slug: Combo['slug'], alt: string): MediaImage => ({
  src: `/media/combos/${slug}-800.webp`,
  srcSet: `/media/combos/${slug}-500.webp 500w, /media/combos/${slug}-800.webp 800w, /media/combos/${slug}-1400.webp 1400w`,
  width: 1400,
  height: COMBO_IMAGE_HEIGHT[slug],
  alt,
});

export const SPRAY_EXTRA = 30;
export const CUSTOM_BASE_PRICE = 330;
/** Custom set pricing: a base price, plus a small extra for every Premium or Elite pick. */
export const CUSTOM_PREMIUM_EXTRA = 10;
export const CUSTOM_ELITE_EXTRA = 25;
/** Only a couple of Elite attars fit in a custom set; all five Elite is the Elite Package. */
export const CUSTOM_MAX_ELITE = 2;
export const ELITE_PRICE = 450;
export const CUSTOM_SLOTS = 5;
/** Most a custom set can cost: two Elite picks and three Premium picks. */
export const CUSTOM_MAX_PRICE =
  CUSTOM_BASE_PRICE + CUSTOM_MAX_ELITE * CUSTOM_ELITE_EXTRA + (CUSTOM_SLOTS - CUSTOM_MAX_ELITE) * CUSTOM_PREMIUM_EXTRA;

export const SMALL_SIZES: SmallSize[] = ['3ml', '6ml'];
export const LARGE_SIZES: LargeSize[] = ['15ml', '30ml', '50ml', '100ml'];
export const ALL_SIZES: Size[] = [...SMALL_SIZES, ...LARGE_SIZES];

export const SIZE_OPTIONS: { id: Size; label: string }[] = ALL_SIZES.map((id) => ({
  id,
  label: id.replace('ml', ' ml'),
}));

/** The alcohol-based perfume spray costs this much less than the oil spray, per size. */
export const PERFUME_DISCOUNT: Record<LargeSize, number> = {
  '15ml': 30,
  '30ml': 50,
  '50ml': 70,
  '100ml': 90,
};

export const BOTTLE_LABELS: Record<Bottle, string> = {
  'roll-on': 'Roll-on',
  spray: 'Spray · oil',
  perfume: 'Spray · perfume (contains alcohol)',
};

export const SPRAY_TYPE_COPY = {
  spray: {
    label: 'Oil',
    hint: 'For better projection and durability, with moderate quality of spray droplets.',
  },
  perfume: {
    label: 'Perfume',
    hint: 'For fine spray droplets, with comparatively moderate projection and durability. Contains alcohol.',
  },
} as const;

export const BOTTLE_OPTIONS: { id: Bottle; label: string; hint: string }[] = [
  { id: 'roll-on', label: 'Roll-on', hint: 'Classic oil bottle' },
  { id: 'spray', label: 'Spray · oil', hint: 'Same oil, in a spray' },
  { id: 'perfume', label: 'Spray · perfume', hint: 'Contains alcohol · 15 ml and up' },
];

const isLargeSize = (size: Size): size is LargeSize => (LARGE_SIZES as string[]).includes(size);

// Price tables for 15–100 ml, roll-on / spray (oil)
const large = (
  r15: number, s15: number, r30: number, s30: number,
  r50: number, s50: number, r100: number, s100: number,
): Record<LargeSize, LargePrice> => ({
  '15ml': { rollOn: r15, spray: s15 },
  '30ml': { rollOn: r30, spray: s30 },
  '50ml': { rollOn: r50, spray: s50 },
  '100ml': { rollOn: r100, spray: s100 },
});

const PRICE_AHSAS = large(430, 450, 750, 810, 1180, 1240, 2040, 2110);
const PRICE_KHAMRAH = large(450, 470, 800, 860, 1230, 1290, 2090, 2160);
const PRICE_COOL_WATER = large(350, 370, 600, 660, 930, 990, 1290, 1360);
const PRICE_WHITE_OUD = large(400, 420, 730, 800, 1030, 1090, 1720, 1790);
const PRICE_VAMPIRE = large(370, 390, 610, 670, 820, 880, 1340, 1410);
// Armani: a little under Cool Water (−10 / −15 / −20 / −30, more off the bigger the bottle).
const PRICE_ARMANI = large(340, 360, 585, 645, 910, 970, 1260, 1330);
const PRICE_HAWAS = large(370, 390, 670, 730, 910, 970, 1520, 1590);
// Our own pricing for the gentle, everyday scents (set by us, not the supplier list).
const PRICE_SALMA = large(320, 340, 550, 610, 850, 910, 1190, 1260);
const PRICE_KASTURI = large(340, 360, 580, 640, 890, 950, 1250, 1320);

/** How much a 15–100 ml bottle "saves" against the crossed-out price. */
export const SAVINGS_STANDARD: Record<LargeSize, number> = {
  '15ml': 100,
  '30ml': 150,
  '50ml': 250,
  '100ml': 400,
};
export const SAVINGS_BIG: Record<LargeSize, number> = {
  '15ml': 150,
  '30ml': 250,
  '50ml': 400,
  '100ml': 500,
};

export const FAMILIES: { id: Family | 'all'; label: string }[] = [
  { id: 'all', label: 'All attars' },
  { id: 'fresh', label: 'Fresh' },
  { id: 'woody', label: 'Woody & oud' },
  { id: 'sweet', label: 'Sweet' },
  { id: 'spicy', label: 'Spicy & warm' },
  { id: 'floral', label: 'Floral' },
  { id: 'traditional', label: 'Traditional' },
];

/** How long it lasts on skin. Attar oils sit close and last longer than sprays. */
export const LONGEVITY_LABELS: Record<Level, string> = {
  1: '4–6 hours',
  2: '6–8 hours',
  3: '8–12 hours',
};

/** How far the scent travels from the wearer. */
export const PROJECTION_LABELS: Record<Level, string> = {
  1: 'Close to skin',
  2: 'Moderate',
  3: 'Strong',
};

export const FAMILY_LABELS: Record<Family, string> = {
  fresh: 'Fresh',
  woody: 'Woody & oud',
  sweet: 'Sweet',
  floral: 'Floral',
  traditional: 'Traditional',
  spicy: 'Spicy & warm',
};

const attarList: Attar[] = [
  {
    slug: 'vampire-blood',
    name: 'Vampire Blood',
    nameBn: 'ভ্যাম্পায়ার ব্লাড',
    family: 'sweet',
    character: 'Strong & sweet',
    intensity: 3,
    notes: { top: ['Red berries', 'Blackcurrant'], heart: ['Rose', 'Plum'], base: ['Amber', 'Vanilla', 'Musk'] },
    longevity: 3,
    projection: 3,
    description:
      'A bold, dark-sweet scent that lasts. Rich, mysterious and warm, with a trail that stays with you.',
    isPremium: true,
    image: attarImage('vampire-blood', 'Vampire Blood attar bottle with a dark red fragrance and rose petals'),
    prices: { '3ml': 100, '6ml': 180 },
    largePrices: PRICE_VAMPIRE,
  },
  {
    slug: 'chocolate-musk',
    name: 'Chocolate Musk',
    nameBn: 'চকোলেট মাস্ক',
    family: 'sweet',
    character: 'Sweet & creamy',
    intensity: 2,
    notes: { top: ['Cocoa'], heart: ['Vanilla', 'Caramel'], base: ['White musk', 'Tonka'] },
    longevity: 2,
    projection: 2,
    description:
      'Cocoa, vanilla and soft musk. Warm, creamy and comforting — an easy everyday gourmand.',
    isPremium: false,
    image: attarImage('chocolate-musk', 'Chocolate Musk attar bottle beside cocoa and vanilla'),
    prices: { '3ml': 80, '6ml': 140 },
    largePrices: PRICE_COOL_WATER,
  },
  {
    slug: 'ahsas-al-arabian',
    name: 'Ahsas Al-Arabian',
    nameBn: 'এহসাস আল এরাবিয়ান',
    family: 'spicy',
    character: 'Spicy & warm',
    intensity: 2,
    notes: { top: ['Saffron', 'Cardamom'], heart: ['Honey', 'Rose'], base: ['Amber', 'Oud', 'Musk'] },
    longevity: 3,
    projection: 2,
    description:
      'Middle-Eastern spice and honey over a warm base. Rich and layered without being heavy.',
    isPremium: true,
    image: attarImage(
      'ahsas-al-arabian',
      'Ahsas Al-Arabian attar bottle with golden fragrance and Arabian lantern',
      true,
    ),
    prices: { '3ml': 110, '6ml': 200 },
    largePrices: PRICE_AHSAS,
  },
  {
    slug: 'green-irani-bakhoor',
    name: 'Green Irani Bakhoor',
    nameBn: 'ইরানি বাখুর',
    family: 'woody',
    character: 'Smoky & earthy',
    intensity: 3,
    notes: { top: ['Green notes', 'Incense'], heart: ['Bakhoor smoke', 'Resin'], base: ['Oud', 'Earthy woods', 'Musk'] },
    longevity: 3,
    projection: 3,
    description:
      'Smoky, earthy bakhoor with a green, resinous edge. Exotic, grounding and unmistakably traditional.',
    isPremium: false,
    image: attarImage(
      'green-irani-bakhoor',
      'Green Irani Bakhoor attar bottle with green fragrance and white flowers',
      true,
    ),
    prices: { '3ml': 80, '6ml': 140 },
    largePrices: PRICE_COOL_WATER,
  },
  {
    slug: 'cool-water',
    name: 'Cool Water',
    nameBn: 'কুল ওয়াটার',
    family: 'fresh',
    character: 'Fresh & aquatic',
    intensity: 1,
    notes: { top: ['Mint', 'Lavender', 'Sea notes'], heart: ['Geranium', 'Jasmine', 'Neroli'], base: ['Musk', 'Cedar', 'Amber'] },
    longevity: 2,
    projection: 2,
    description:
      'Clean aquatic freshness, like cold water on stone. Light, bright and made for daytime.',
    isPremium: true,
    image: attarImage('cool-water', 'Cool Water attar bottle with blue fragrance and water splashes'),
    prices: { '3ml': 100, '6ml': 180 },
    largePrices: PRICE_COOL_WATER,
    largeSavings: SAVINGS_BIG,
  },
  {
    slug: 'ameer-al-oud',
    name: 'Ameer Al Oud',
    nameBn: 'আমীর আল ওউদ',
    family: 'woody',
    character: 'Woody & oud',
    intensity: 3,
    notes: { top: ['Saffron'], heart: ['Oud', 'Rose'], base: ['Sandalwood', 'Amber', 'Musk'] },
    longevity: 3,
    projection: 3,
    description:
      'Royal Arabian oud softened with creamy sandalwood. Deep, warm and confident.',
    isPremium: true,
    image: attarImage('ameer-al-oud', 'Ameer Al Oud attar bottle with oud wood and brass lantern'),
    prices: { '3ml': 100, '6ml': 180 },
    largePrices: PRICE_COOL_WATER,
  },
  {
    slug: 'white-oud',
    name: 'White Oud',
    nameBn: 'হোয়াইট ওউদ',
    family: 'woody',
    character: 'Powdery & woody',
    intensity: 2,
    notes: { top: ['Soft spice'], heart: ['White oud', 'Powdery iris'], base: ['Musk', 'Sandalwood'] },
    longevity: 2,
    projection: 1,
    description:
      'A soft, powdery oud. Elegant, quiet and close to the skin — refined rather than loud.',
    isPremium: true,
    image: attarImage('white-oud', 'White Oud attar bottle with white flowers and oud wood'),
    prices: { '3ml': 100, '6ml': 180 },
    largePrices: PRICE_WHITE_OUD,
  },
  {
    slug: 'green-musk',
    name: 'Green Musk / Kasturi',
    nameBn: 'গ্রীন কস্তুরি',
    family: 'fresh',
    character: 'Fresh & herbal',
    intensity: 1,
    notes: { top: ['Green herbs'], heart: ['White flowers'], base: ['Clean musk'] },
    longevity: 2,
    projection: 1,
    description:
      'Green herbs over fresh, skin-close musk. Crisp, natural and clean — the scent of a fresh start.',
    isPremium: true,
    image: attarImage('green-musk', 'Green Musk attar bottle with green fragrance and white flowers'),
    prices: { '3ml': 90, '6ml': 160 },
    largePrices: PRICE_KASTURI,
    largeSavings: SAVINGS_BIG,
  },
  {
    slug: 'salma',
    name: 'Salma',
    nameBn: 'সালমা',
    family: 'floral',
    character: 'Soft floral',
    intensity: 1,
    notes: { top: ['Soft florals'], heart: ['Rose', 'Jasmine'], base: ['Soft musk'] },
    longevity: 2,
    projection: 1,
    description:
      'A traditional soft floral. Calm, soothing and gentle — a quiet everyday classic.',
    isPremium: false,
    image: attarImage('salma', 'Salma attar bottle with amber fragrance and white roses', true),
    prices: { '3ml': 70, '6ml': 120 },
    largePrices: PRICE_SALMA,
    largeSavings: SAVINGS_BIG,
  },
  {
    slug: 'jannatul-firdaus',
    name: 'Jannatul Firdaus',
    nameBn: 'জান্নাতুল ফিরদাউস',
    family: 'traditional',
    character: 'Traditional & deep',
    intensity: 2,
    notes: { top: ['Green florals'], heart: ['Sweet florals', 'Rose'], base: ['Sandalwood', 'Musk'] },
    longevity: 3,
    projection: 2,
    description:
      'The classic green attar — sweet, deep and familiar. A fragrance loved across generations.',
    isPremium: false,
    image: attarImage('jannatul-firdaus', 'Jannatul Firdaus attar bottle with deep green fragrance'),
    prices: { '3ml': 80, '6ml': 140 },
    largePrices: PRICE_COOL_WATER,
    largeSavings: SAVINGS_BIG,
  },
  {
    slug: 'armani',
    name: 'Armani',
    nameBn: 'আরমানি',
    family: 'fresh',
    character: 'Fresh & modern',
    intensity: 1,
    notes: { top: ['Bergamot', 'Lemon', 'Sea notes'], heart: ['Jasmine', 'Rosemary'], base: ['White musk', 'Cedar', 'Patchouli'] },
    longevity: 2,
    projection: 2,
    description:
      'A fresh, modern designer-style scent. Clean, classy and easy to wear every day.',
    isPremium: false,
    image: attarImage('armani', 'Armani attar bottle with golden fragrance and Arabian lantern'),
    prices: { '3ml': 80, '6ml': 140 },
    largePrices: PRICE_ARMANI,
  },
  {
    slug: 'lattafa-khamrah',
    name: 'Lattafa Khamrah',
    nameBn: 'লাতাফা খামরাহ',
    family: 'sweet',
    character: 'Warm & gourmand',
    intensity: 3,
    notes: { top: ['Cinnamon', 'Nutmeg', 'Bergamot'], heart: ['Dates', 'Praline', 'Tuberose'], base: ['Vanilla', 'Tonka', 'Amberwood', 'Myrrh'] },
    longevity: 3,
    projection: 3,
    description:
      'A rich, sweet and luxurious fragrance with notes of dates, vanilla and spices.',
    isPremium: true,
    isElite: true,
    image: attarImage('lattafa-khamrah', 'Lattafa Khamrah attar bottle with amber fragrance, dates and cinnamon'),
    prices: { '3ml': 120, '6ml': 220 },
    largePrices: PRICE_KHAMRAH,
  },
  {
    slug: 'dior-sauvage',
    name: 'Dior Sauvage',
    nameBn: 'ডিওর সাভাজ',
    family: 'fresh',
    character: 'Fresh & masculine',
    intensity: 2,
    notes: { top: ['Bergamot', 'Pepper'], heart: ['Lavender', 'Sichuan pepper', 'Geranium'], base: ['Ambroxan', 'Cedar', 'Labdanum'] },
    longevity: 3,
    projection: 3,
    description:
      'A bold and modern scent with a fresh, spicy and woody character.',
    isPremium: true,
    isElite: true,
    image: attarImage('dior-sauvage', 'Dior Sauvage attar bottle with golden fragrance beside dark stones and mint'),
    prices: { '3ml': 100, '6ml': 180 },
    largePrices: PRICE_WHITE_OUD,
  },
  {
    slug: 'bleu-de-chanel',
    name: 'Bleu de Chanel',
    nameBn: 'ব্লু দে চ্যানেল',
    family: 'woody',
    character: 'Elegant & versatile',
    intensity: 2,
    notes: { top: ['Grapefruit', 'Lemon', 'Mint'], heart: ['Ginger', 'Nutmeg', 'Jasmine'], base: ['Incense', 'Cedar', 'Sandalwood'] },
    longevity: 2,
    projection: 2,
    description:
      'A sophisticated, fresh and woody fragrance that suits every occasion.',
    isPremium: true,
    isElite: true,
    image: attarImage('bleu-de-chanel', 'Bleu de Chanel attar bottle with golden fragrance on blue velvet and wood'),
    prices: { '3ml': 100, '6ml': 180 },
    largePrices: PRICE_WHITE_OUD,
  },
  {
    slug: 'creed',
    name: 'Creed',
    nameBn: 'ক্রিড',
    family: 'fresh',
    character: 'Refined & classy',
    intensity: 2,
    notes: { top: ['Pineapple', 'Bergamot', 'Blackcurrant'], heart: ['Birch', 'Jasmine', 'Patchouli'], base: ['Musk', 'Oakmoss', 'Ambergris', 'Vanilla'] },
    longevity: 3,
    projection: 2,
    description:
      'A sophisticated and long-lasting scent with a fresh, elegant and luxurious profile.',
    isPremium: true,
    isElite: true,
    image: attarImage('creed', 'Creed attar bottle with golden fragrance on marble with white flowers'),
    prices: { '3ml': 110, '6ml': 200 },
    largePrices: PRICE_AHSAS,
  },
  {
    slug: 'hawas-ice',
    name: 'Hawas Ice',
    nameBn: 'হাওয়াস আইস',
    family: 'fresh',
    character: 'Fresh & energetic',
    intensity: 1,
    notes: { top: ['Lemon', 'Bergamot', 'Mint'], heart: ['Apple', 'Aquatic notes', 'Plum'], base: ['Ambergris', 'Musk', 'Driftwood'] },
    longevity: 2,
    projection: 2,
    description:
      'A cool, refreshing and long-lasting fragrance with a modern, airy and aquatic feel.',
    isPremium: true,
    isElite: true,
    image: attarImage('hawas-ice', 'Hawas Ice attar bottle with golden fragrance among ice cubes and mint'),
    prices: { '3ml': 100, '6ml': 180 },
    largePrices: PRICE_HAWAS,
  },
];

// Every attar list on the site (shop, home showcase, custom-set picker) is shown A–Z.
export const attars: Attar[] = [...attarList].sort((a, b) => a.name.localeCompare(b.name));

export const combos: Combo[] = [
  {
    slug: 'regular',
    name: 'Regular Package',
    nameBn: 'রেগুলার প্যাকেজ',
    price: 300,
    image: comboImage('regular', 'Deeniyat Regular Package gift box with five attars and a free tasbih'),
    items: ['salma', 'armani', 'green-irani-bakhoor', 'jannatul-firdaus', 'chocolate-musk'],
    gift: 'Free tasbih included',
    description:
      'Five everyday attars in one gift box: Salma, Armani, Green Irani Bakhoor, Jannatul Firdaus and Chocolate Musk.',
  },
  {
    slug: 'premium',
    name: 'Premium Package',
    nameBn: 'প্রিমিয়াম প্যাকেজ',
    price: 350,
    image: comboImage('premium', 'Deeniyat Premium Package gift box with five premium attars and a tasbih'),
    items: ['ameer-al-oud', 'ahsas-al-arabian', 'vampire-blood', 'green-musk', 'cool-water'],
    gift: 'Free premium tasbih',
    description:
      'Five premium attars in one gift box: Ameer Al Oud, Ahsas Al-Arabian, Vampire Blood, Green Musk and Cool Water.',
  },
  {
    slug: 'elite',
    name: 'Elite Package',
    nameBn: 'এলিট প্যাকেজ',
    price: ELITE_PRICE,
    image: comboImage('elite', 'Deeniyat Elite Package gift box with five designer-inspired attars and a tasbih'),
    items: ['lattafa-khamrah', 'dior-sauvage', 'bleu-de-chanel', 'creed', 'hawas-ice'],
    gift: 'Free premium tasbih',
    description:
      'Five Elite attars in one gift box: Lattafa Khamrah, Dior Sauvage, Bleu de Chanel, Creed and Hawas Ice.',
  },
  {
    slug: 'custom',
    name: 'Customized Package',
    nameBn: 'কাস্টমাইজড প্যাকেজ',
    price: CUSTOM_BASE_PRICE,
    image: comboImage('custom', 'Deeniyat Customized Package gift box with five attars of your choice'),
    items: [],
    gift: 'Free tasbih included',
    isCustom: true,
    description:
      'Choose any five attars and build your own gift box. From ৳330, plus ৳10 for each Premium pick and ৳25 for each Elite pick (up to two Elite).',
  },
];

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'inside-dhaka',
    label: 'Inside Dhaka',
    labelBn: 'ঢাকার ভেতর',
    charge: 60,
    estimate: 'Within 3 days',
  },
  {
    id: 'outside-dhaka',
    label: 'Outside Dhaka',
    labelBn: 'ঢাকার বাইরে',
    charge: 120,
    estimate: 'Within 5 days',
  },
  {
    id: 'buet-pickup',
    label: 'BUET campus pickup',
    labelBn: 'বুয়েট ক্যাম্পাস',
    charge: 0,
    estimate: 'Free handover',
    isPickup: true,
  },
  {
    id: 'kuet-pickup',
    label: 'KUET campus pickup',
    labelBn: 'কুয়েট ক্যাম্পাস',
    charge: 0,
    estimate: 'Free handover',
    isPickup: true,
  },
];

export const PAYMENT_METHODS = [
  {
    id: 'cod' as const,
    label: 'Cash on delivery',
    labelBn: 'ক্যাশ অন ডেলিভারি',
    hint: 'Pay when the parcel reaches you.',
  },
  {
    id: 'bkash' as const,
    label: 'bKash',
    labelBn: 'বিকাশ',
    hint: 'Send the amount first, then enter your TrxID.',
  },
];

export const getAttar = (slug: string): Attar | undefined =>
  attars.find((attar) => attar.slug === slug);

export const getCombo = (slug: string): Combo | undefined =>
  combos.find((combo) => combo.slug === slug);

/**
 * Price of one bottle, or null when that combination is not sold online
 * (perfume spray in 3/6 ml, or a large size whose price we haven't set yet).
 */
export const getAttarPrice = (attar: Attar, size: Size, bottle: Bottle): number | null => {
  if (!isLargeSize(size)) {
    if (bottle === 'perfume') return null;
    return attar.prices[size] + (bottle === 'spray' ? SPRAY_EXTRA : 0);
  }
  const entry = attar.largePrices?.[size];
  if (!entry) return null;
  if (bottle === 'roll-on') return entry.rollOn;
  if (bottle === 'spray') return entry.spray;
  return entry.spray - PERFUME_DISCOUNT[size];
};

/** The crossed-out "regular" price for 15–100 ml, or null when there is none. */
export const getCompareAtPrice = (attar: Attar, size: Size, bottle: Bottle): number | null => {
  if (!isLargeSize(size)) return null;
  const price = getAttarPrice(attar, size, bottle);
  if (price === null) return null;
  return price + (attar.largeSavings ?? SAVINGS_STANDARD)[size];
};

/** Taka saved on a cart line against the crossed-out price (0 when none). */
export const getLineSaving = (line: CartLine): number => {
  if (line.kind !== 'attar') return 0;
  const attar = getAttar(line.slug);
  if (!attar) return 0;
  const price = getAttarPrice(attar, line.size, line.bottle);
  const compare = getCompareAtPrice(attar, line.size, line.bottle);
  return price !== null && compare !== null ? (compare - price) * line.quantity : 0;
};

export const isSizeAvailable = (attar: Attar, size: Size): boolean =>
  getAttarPrice(attar, size, 'roll-on') !== null;

export const isLargeSizeKey = isLargeSize;

/** Highest price an attar is sold for online (largest available size as an oil spray). */
export const getTopPrice = (attar: Attar): number =>
  Math.max(...ALL_SIZES.map((size) => getAttarPrice(attar, size, 'spray') ?? 0));

export const getFromPrice = (attar: Attar): number => Math.min(...Object.values(attar.prices));

export const countPremiumPicks = (picks: string[]): number =>
  picks.filter((slug) => getAttar(slug)?.isPremium).length;

export const countElitePicks = (picks: string[]): number =>
  picks.filter((slug) => getAttar(slug)?.isElite).length;

/** Premium picks that are not Elite (Elite attars are priced on their own). */
export const countPremiumOnlyPicks = (picks: string[]): number =>
  picks.filter((slug) => {
    const attar = getAttar(slug);
    return Boolean(attar?.isPremium && !attar.isElite);
  }).length;

export type CustomBreakdown = {
  base: number;
  premiumCount: number;
  premiumExtra: number;
  eliteCount: number;
  eliteExtra: number;
  total: number;
};

export const getCustomBreakdown = (picks: string[]): CustomBreakdown => {
  const premiumCount = countPremiumOnlyPicks(picks);
  const eliteCount = countElitePicks(picks);
  const premiumExtra = premiumCount * CUSTOM_PREMIUM_EXTRA;
  const eliteExtra = eliteCount * CUSTOM_ELITE_EXTRA;
  return {
    base: CUSTOM_BASE_PRICE,
    premiumCount,
    premiumExtra,
    eliteCount,
    eliteExtra,
    total: CUSTOM_BASE_PRICE + premiumExtra + eliteExtra,
  };
};

export const getCustomPrice = (picks: string[]): number => getCustomBreakdown(picks).total;

/** A custom set may hold at most CUSTOM_MAX_ELITE Elite attars. */
export const isValidCustomSet = (picks: string[]): boolean =>
  picks.length === CUSTOM_SLOTS && countElitePicks(picks) <= CUSTOM_MAX_ELITE;

export const getCustomGift = (): string => 'Free tasbih included';

export const getComboPrice = (combo: Combo, picks?: string[]): number =>
  combo.isCustom ? getCustomPrice(picks ?? []) : combo.price;

export const getLineKey = (line: CartLine): string => {
  if (line.kind === 'attar') return `${line.slug}:${line.size}:${line.bottle}`;
  if (line.kind === 'combo') return `combo:${line.slug}`;
  return `custom:${[...line.picks].sort().join('|')}`;
};

export const getLineUnitPrice = (line: CartLine): number => {
  if (line.kind === 'attar') {
    const attar = getAttar(line.slug);
    return attar ? (getAttarPrice(attar, line.size, line.bottle) ?? 0) : 0;
  }
  if (line.kind === 'combo') return getCombo(line.slug)?.price ?? 0;
  return getCustomPrice(line.picks);
};

export const getLineTitle = (line: CartLine): string => {
  if (line.kind === 'attar') return getAttar(line.slug)?.name ?? 'Attar';
  if (line.kind === 'combo') return getCombo(line.slug)?.name ?? 'Combo package';
  return 'Customized Package';
};

export const getLineSubtitle = (line: CartLine): string => {
  if (line.kind === 'attar') {
    return `${line.size} · ${BOTTLE_LABELS[line.bottle]}`;
  }
  if (line.kind === 'combo') {
    const combo = getCombo(line.slug);
    return combo ? combo.items.map((slug) => getAttar(slug)?.name ?? slug).join(', ') : '';
  }
  return line.picks.map((slug) => getAttar(slug)?.name ?? slug).join(', ');
};

export const getLineImage = (line: CartLine): MediaImage => {
  if (line.kind === 'attar') return getAttar(line.slug)?.image ?? attars[0].image;
  if (line.kind === 'combo') return getCombo(line.slug)?.image ?? combos[0].image;
  return getCombo('custom')?.image ?? combos[2].image;
};

export const getLineNameBn = (line: CartLine): string => {
  if (line.kind === 'attar') return getAttar(line.slug)?.nameBn ?? '';
  if (line.kind === 'combo') return getCombo(line.slug)?.nameBn ?? '';
  return 'কাস্টমাইজড প্যাকেজ';
};
