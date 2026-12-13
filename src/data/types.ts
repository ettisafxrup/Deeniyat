export type Size = '3ml' | '6ml';
export type Bottle = 'roll-on' | 'spray';
export type Family = 'fresh' | 'woody' | 'sweet' | 'floral' | 'traditional' | 'spicy';
export type Intensity = 1 | 2 | 3;
/** 1 = light, 2 = moderate, 3 = strong. Used for longevity and projection. */
export type Level = 1 | 2 | 3;

export type ScentNotes = {
  top: string[];
  heart: string[];
  base: string[];
};

export type MediaImage = {
  src: string;
  srcSet: string;
  thumb?: string;
  width: number;
  height: number;
  alt: string;
};

export type Attar = {
  slug: string;
  name: string;
  nameBn: string;
  family: Family;
  character: string;
  intensity: Intensity;
  notes: ScentNotes;
  longevity: Level;
  projection: Level;
  description: string;
  isPremium: boolean;
  /** Designer-inspired line. Elite attars also count as premium. */
  isElite?: boolean;
  image: MediaImage;
  prices: Record<Size, number>;
};

export type ReadyComboSlug = 'regular' | 'premium' | 'elite';

export type Combo = {
  slug: ReadyComboSlug | 'custom';
  name: string;
  nameBn: string;
  price: number;
  image: MediaImage;
  items: string[];
  gift: string;
  description: string;
  isCustom?: boolean;
};

export type DeliveryOption = {
  id: string;
  label: string;
  labelBn: string;
  charge: number;
  estimate: string;
  isPickup?: boolean;
};

export type PaymentMethod = 'cod' | 'bkash';

export type AttarLine = {
  kind: 'attar';
  slug: string;
  size: Size;
  bottle: Bottle;
  quantity: number;
};

export type ComboLine = {
  kind: 'combo';
  slug: ReadyComboSlug;
  quantity: number;
};

export type CustomLine = {
  kind: 'custom';
  picks: string[];
  quantity: number;
};

export type CartLine = AttarLine | ComboLine | CustomLine;
