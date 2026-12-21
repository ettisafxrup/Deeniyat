import { describe, expect, it } from 'vitest';
import { findPromo, promoDiscount } from './promos';

describe('promo codes', () => {
  const before = new Date('2026-12-20T12:00:00+06:00');
  it('accepts Tushar10 in any case before it ends', () => {
    const promo = findPromo(' tushar10 ', before);
    expect(promo).not.toBeNull();
    expect(promo).not.toBe('expired');
    expect(promoDiscount({ percent: 10 }, 1230)).toBe(123);
  });
  it('still works on 31 December, Dhaka time, and expires after', () => {
    expect(findPromo('TUSHAR10', new Date('2026-12-31T23:30:00+06:00'))).not.toBe('expired');
    expect(findPromo('TUSHAR10', new Date('2027-01-01T00:00:01+06:00'))).toBe('expired');
  });
  it('rejects unknown codes', () => {
    expect(findPromo('FREE100', before)).toBeNull();
  });
});
