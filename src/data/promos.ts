/**
 * Promo codes. The same list lives in order-sheet/Code.gs (PROMOS) — the sheet
 * re-checks every discount, so change both places together.
 */
export type Promo = {
  code: string;
  /** Percent off the item subtotal (delivery is not discounted). */
  percent: number;
  /** Last moment the code works, Dhaka time. */
  until: string;
};

export const PROMOS: Promo[] = [
  { code: 'TUSHAR10', percent: 10, until: '2026-12-31T23:59:59+06:00' },
];

export type AppliedPromo = { code: string; percent: number; discount: number };

export const normalizePromoCode = (value: string): string => value.trim().toUpperCase();

export const findPromo = (value: string, now: Date = new Date()): Promo | 'expired' | null => {
  const code = normalizePromoCode(value);
  const promo = PROMOS.find((item) => item.code === code);
  if (!promo) return null;
  return now.getTime() > new Date(promo.until).getTime() ? 'expired' : promo;
};

export const promoDiscount = (promo: Pick<Promo, 'percent'>, subtotal: number): number =>
  Math.round((subtotal * promo.percent) / 100);
