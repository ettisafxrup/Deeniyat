import type {
  Attar,
  Bottle,
  CartLine,
  Combo,
  DeliveryOption,
  Family,
  MediaImage,
  Size,
} from './types';

const attarImage = (slug: string, alt: string, portrait = false): MediaImage => ({
  src: `/media/attars/${slug}-640.webp`,
  srcSet: `/media/attars/${slug}-400.webp 400w, /media/attars/${slug}-640.webp 640w, /media/attars/${slug}-1200.webp 1200w`,
  thumb: `/media/attars/thumbs/${slug}.webp`,
  width: portrait ? 1086 : 1200,
  height: portrait ? 1448 : 1200,
  alt,
});

const comboImage = (
  slug: 'regular' | 'premium' | 'custom',
  alt: string,
): MediaImage => ({
  src: `/media/combos/${slug}-800.webp`,
  srcSet: `/media/combos/${slug}-500.webp 500w, /media/combos/${slug}-800.webp 800w, /media/combos/${slug}-1400.webp 1400w`,
  width: slug === 'custom' ? 1400 : 1400,
  height: slug === 'custom' ? 1050 : 788,
  alt,
});

export const SPRAY_EXTRA = 30;
export const CUSTOM_BASE_PRICE = 330;
export const CUSTOM_PREMIUM_PRICE = 350;
export const CUSTOM_SLOTS = 5;

export const SIZE_OPTIONS: { id: Size; label: string }[] = [
  { id: '3ml', label: '3 ml' },
  { id: '6ml', label: '6 ml' },
];

export const BOTTLE_OPTIONS: { id: Bottle; label: string; hint: string; extra: number }[] = [
  { id: 'roll-on', label: 'Roll-on', hint: 'Classic attar bottle', extra: 0 },
  { id: 'spray', label: 'Spray', hint: `+৳${SPRAY_EXTRA}`, extra: SPRAY_EXTRA },
];

export const FAMILIES: { id: Family | 'all'; label: string }[] = [
  { id: 'all', label: 'All attars' },
  { id: 'fresh', label: 'Fresh' },
  { id: 'woody', label: 'Woody & oud' },
  { id: 'sweet', label: 'Sweet' },
  { id: 'spicy', label: 'Spicy & warm' },
  { id: 'floral', label: 'Floral' },
  { id: 'traditional', label: 'Traditional' },
];

export const FAMILY_LABELS: Record<Family, string> = {
  fresh: 'Fresh',
  woody: 'Woody & oud',
  sweet: 'Sweet',
  floral: 'Floral',
  traditional: 'Traditional',
  spicy: 'Spicy & warm',
};

export const attars: Attar[] = [
  {
    slug: 'vampire-blood',
    name: 'Vampire Blood',
    nameBn: 'ভ্যাম্পায়ার ব্লাড',
    family: 'sweet',
    character: 'Strong & sweet',
    intensity: 3,
    description:
      'A bold, dark-sweet scent that lasts. Rich, mysterious and warm, with a trail that stays with you.',
    isPremium: true,
    image: attarImage('vampire-blood', 'Vampire Blood attar bottle with a dark red fragrance and rose petals'),
    prices: { '3ml': 100, '6ml': 180 },
  },
  {
    slug: 'chocolate-musk',
    name: 'Chocolate Musk',
    nameBn: 'চকোলেট মাস্ক',
    family: 'sweet',
    character: 'Sweet & creamy',
    intensity: 2,
    description:
      'Cocoa, vanilla and soft musk. Warm, creamy and comforting — an easy everyday gourmand.',
    isPremium: false,
    image: attarImage('chocolate-musk', 'Chocolate Musk attar bottle beside cocoa and vanilla'),
    prices: { '3ml': 80, '6ml': 140 },
  },
  {
    slug: 'ahsas-al-arabian',
    name: 'Ahsas Al-Arabian',
    nameBn: 'এহসাস আল এরাবিয়ান',
    family: 'spicy',
    character: 'Spicy & warm',
    intensity: 2,
    description:
      'Middle-Eastern spice and honey over a warm base. Rich and layered without being heavy.',
    isPremium: true,
    image: attarImage(
      'ahsas-al-arabian',
      'Ahsas Al-Arabian attar bottle with golden fragrance and Arabian lantern',
      true,
    ),
    prices: { '3ml': 110, '6ml': 200 },
  },
  {
    slug: 'green-irani-bakhoor',
    name: 'Green Irani Bakhoor',
    nameBn: 'ইরানি বাখুর',
    family: 'woody',
    character: 'Smoky & earthy',
    intensity: 3,
    description:
      'Smoky, earthy bakhoor with a green, resinous edge. Exotic, grounding and unmistakably traditional.',
    isPremium: false,
    image: attarImage(
      'green-irani-bakhoor',
      'Green Irani Bakhoor attar bottle with green fragrance and white flowers',
      true,
    ),
    prices: { '3ml': 80, '6ml': 140 },
  },
  {
    slug: 'cool-water',
    name: 'Cool Water',
    nameBn: 'কুল ওয়াটার',
    family: 'fresh',
    character: 'Fresh & aquatic',
    intensity: 1,
    description:
      'Clean aquatic freshness, like cold water on stone. Light, bright and made for daytime.',
    isPremium: true,
    image: attarImage('cool-water', 'Cool Water attar bottle with blue fragrance and water splashes'),
    prices: { '3ml': 100, '6ml': 180 },
  },
  {
    slug: 'ameer-al-oud',
    name: 'Ameer Al Oud',
    nameBn: 'আমীর আল ওউদ',
    family: 'woody',
    character: 'Woody & oud',
    intensity: 3,
    description:
      'Royal Arabian oud softened with creamy sandalwood. Deep, warm and confident.',
    isPremium: true,
    image: attarImage('ameer-al-oud', 'Ameer Al Oud attar bottle with oud wood and brass lantern'),
    prices: { '3ml': 100, '6ml': 180 },
  },
  {
    slug: 'white-oud',
    name: 'White Oud',
    nameBn: 'হোয়াইট ওউদ',
    family: 'woody',
    character: 'Powdery & woody',
    intensity: 2,
    description:
      'A soft, powdery oud. Elegant, quiet and close to the skin — refined rather than loud.',
    isPremium: true,
    image: attarImage('white-oud', 'White Oud attar bottle with white flowers and oud wood'),
    prices: { '3ml': 100, '6ml': 180 },
  },
  {
    slug: 'green-musk',
    name: 'Green Musk / Kasturi',
    nameBn: 'গ্রীন কস্তুরি',
    family: 'fresh',
    character: 'Fresh & herbal',
    intensity: 1,
    description:
      'Green herbs over fresh, skin-close musk. Crisp, natural and clean — the scent of a fresh start.',
    isPremium: true,
    image: attarImage('green-musk', 'Green Musk attar bottle with green fragrance and white flowers'),
    prices: { '3ml': 90, '6ml': 160 },
  },
  {
    slug: 'salma',
    name: 'Salma',
    nameBn: 'সালমা',
    family: 'floral',
    character: 'Soft floral',
    intensity: 1,
    description:
      'A traditional soft floral. Calm, soothing and gentle — a quiet everyday classic.',
    isPremium: false,
    image: attarImage('salma', 'Salma attar bottle with amber fragrance and white roses', true),
    prices: { '3ml': 70, '6ml': 120 },
  },
  {
    slug: 'jannatul-firdaus',
    name: 'Jannatul Firdaus',
    nameBn: 'জান্নাতুল ফিরদাউস',
    family: 'traditional',
    character: 'Traditional & deep',
    intensity: 2,
    description:
      'The classic green attar — sweet, deep and familiar. A fragrance loved across generations.',
    isPremium: false,
    image: attarImage('jannatul-firdaus', 'Jannatul Firdaus attar bottle with deep green fragrance'),
    prices: { '3ml': 80, '6ml': 140 },
  },
  {
    slug: 'armani',
    name: 'Armani',
    nameBn: 'আরমানি',
    family: 'fresh',
    character: 'Fresh & modern',
    intensity: 1,
    description:
      'A fresh, modern designer-style scent. Clean, classy and easy to wear every day.',
    isPremium: false,
    image: attarImage('armani', 'Armani attar bottle with golden fragrance and Arabian lantern'),
    prices: { '3ml': 80, '6ml': 140 },
  },
];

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
    slug: 'custom',
    name: 'Customized Package',
    nameBn: 'কাস্টমাইজড প্যাকেজ',
    price: CUSTOM_BASE_PRICE,
    image: comboImage('custom', 'Deeniyat Customized Package gift box with five attars of your choice'),
    items: [],
    gift: 'Free tasbih included',
    isCustom: true,
    description:
      'Choose any five attars and build your own gift box. ৳330 for four or fewer premium picks, ৳350 for four or more.',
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

export const getAttarPrice = (attar: Attar, size: Size, bottle: Bottle): number =>
  attar.prices[size] + (bottle === 'spray' ? SPRAY_EXTRA : 0);

export const getFromPrice = (attar: Attar): number => Math.min(...Object.values(attar.prices));

export const countPremiumPicks = (picks: string[]): number =>
  picks.filter((slug) => getAttar(slug)?.isPremium).length;

export const getCustomPrice = (picks: string[]): number =>
  countPremiumPicks(picks) > 3 ? CUSTOM_PREMIUM_PRICE : CUSTOM_BASE_PRICE;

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
    return attar ? getAttarPrice(attar, line.size, line.bottle) : 0;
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
    return `${line.size} · ${line.bottle === 'spray' ? 'Spray bottle' : 'Roll-on'}`;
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
