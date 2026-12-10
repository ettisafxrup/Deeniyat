export type Size = '3ml' | '6ml';
export type Bottle = 'roll-on' | 'spray';
export type Family = 'fresh' | 'woody' | 'sweet' | 'floral' | 'traditional' | 'spicy';
export type Intensity = 1 | 2 | 3;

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
  description: string;
  isPremium: boolean;
  image: MediaImage;
  prices: Record<Size, number>;
};

export type Combo = {
  slug: 'regular' | 'premium' | 'custom';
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
  slug: 'regular' | 'premium';
  quantity: number;
};

export type CustomLine = {
  kind: 'custom';
  picks: string[];
  quantity: number;
};

export type CartLine = AttarLine | ComboLine | CustomLine;
