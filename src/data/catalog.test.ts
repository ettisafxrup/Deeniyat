import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CUSTOM_BASE_PRICE,
  CUSTOM_PREMIUM_PRICE,
  SPRAY_EXTRA,
  attars,
  combos,
  countPremiumPicks,
  getAttar,
  getAttarPrice,
  getCustomPrice,
  getLineKey,
} from './catalog';

const premiumPicks = ['vampire-blood', 'ahsas-al-arabian', 'ameer-al-oud', 'green-musk'];

describe('catalog', () => {
  it('has all eleven attars with two sizes each', () => {
    expect(attars).toHaveLength(11);
    for (const attar of attars) {
      expect(attar.prices['3ml']).toBeGreaterThan(0);
      expect(attar.prices['6ml']).toBeGreaterThan(attar.prices['3ml']);
      expect(attar.nameBn.length).toBeGreaterThan(0);
    }
  });

  it('adds the spray surcharge to the base size price', () => {
    const salma = getAttar('salma');
    expect(salma).toBeDefined();
    if (!salma) return;
    expect(getAttarPrice(salma, '3ml', 'roll-on')).toBe(70);
    expect(getAttarPrice(salma, '3ml', 'spray')).toBe(70 + SPRAY_EXTRA);
    expect(getAttarPrice(salma, '6ml', 'spray')).toBe(120 + SPRAY_EXTRA);
  });

  it('prices a custom set by how many premium attars it contains', () => {
    expect(countPremiumPicks(premiumPicks.slice(0, 3))).toBe(3);
    expect(getCustomPrice(premiumPicks.slice(0, 3))).toBe(CUSTOM_BASE_PRICE);
    expect(countPremiumPicks(premiumPicks)).toBe(4);
    expect(getCustomPrice(premiumPicks)).toBe(CUSTOM_PREMIUM_PRICE);
  });

  it('only references real attars inside ready-made combos', () => {
    for (const combo of combos.filter((item) => !item.isCustom)) {
      expect(combo.items).toHaveLength(5);
      for (const slug of combo.items) {
        expect(getAttar(slug), `${combo.slug} references ${slug}`).toBeDefined();
      }
    }
  });

  it('keeps cart line keys stable and distinct', () => {
    expect(getLineKey({ kind: 'attar', slug: 'salma', size: '3ml', bottle: 'roll-on', quantity: 1 })).toBe(
      'salma:3ml:roll-on',
    );
    expect(getLineKey({ kind: 'combo', slug: 'regular', quantity: 1 })).toBe('combo:regular');
    expect(getLineKey({ kind: 'custom', picks: ['salma', 'armani'], quantity: 1 })).toBe(
      getLineKey({ kind: 'custom', picks: ['armani', 'salma'], quantity: 1 }),
    );
  });

  it('ships every referenced image at every advertised width', () => {
    const media = [...attars.map((attar) => attar.image), ...combos.map((combo) => combo.image)];
    for (const image of media) {
      const files = [
        image.src,
        ...image.srcSet.split(',').map((entry) => entry.trim().split(' ')[0]),
        ...(image.thumb ? [image.thumb] : []),
      ];
      for (const file of files) {
        const path = join(process.cwd(), 'public', file.replace(/^\//, ''));
        expect(existsSync(path), `missing ${file}`).toBe(true);
      }
    }
  });
});
