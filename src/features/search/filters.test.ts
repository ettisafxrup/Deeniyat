import { describe, expect, it } from 'vitest';
import { attars } from '../../data/catalog';
import { filterAttars } from './filters';

const base = { query: '', family: 'all' as const, premiumOnly: false, sort: 'featured' as const };

describe('catalog filters', () => {
  it('returns everything by default', () => {
    expect(filterAttars(attars, base)).toHaveLength(attars.length);
  });

  it('searches by English and Bengali name', () => {
    // "oud" matches oud names and the "Woody & oud" family label; results come back A–Z
    expect(filterAttars(attars, { ...base, query: 'oud' }).map((attar) => attar.slug)).toEqual([
      'ameer-al-oud',
      'bleu-de-chanel',
      'green-irani-bakhoor',
      'white-oud',
    ]);
    expect(filterAttars(attars, { ...base, query: 'সালমা' }).map((attar) => attar.slug)).toEqual([
      'salma',
    ]);
  });

  it('filters by family and premium flag', () => {
    const woody = filterAttars(attars, { ...base, family: 'woody' });
    expect(woody.length).toBeGreaterThan(0);
    expect(woody.every((attar) => attar.family === 'woody')).toBe(true);

    const premium = filterAttars(attars, { ...base, premiumOnly: true });
    expect(premium.length).toBeGreaterThan(0);
    expect(premium.every((attar) => attar.isPremium)).toBe(true);
  });

  it('sorts by price both ways', () => {
    const ascending = filterAttars(attars, { ...base, sort: 'price-asc' });
    const descending = filterAttars(attars, { ...base, sort: 'price-desc' });
    expect(ascending[0].prices['3ml']).toBeLessThanOrEqual(ascending.at(-1)!.prices['3ml']);
    expect(descending[0].prices['3ml']).toBeGreaterThanOrEqual(descending.at(-1)!.prices['3ml']);
  });
});
