import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CUSTOM_BASE_PRICE,
  CUSTOM_ELITE_EXTRA,
  CUSTOM_MAX_PRICE,
  CUSTOM_PREMIUM_EXTRA,
  ELITE_PRICE,
  SPRAY_EXTRA,
  attars,
  combos,
  countElitePicks,
  getAttar,
  getCombo,
  getAttarPrice,
  getCustomPrice,
  isValidCustomSet,
  getLineKey,
} from './catalog';


describe('catalog', () => {
  it('has all sixteen attars with two sizes each', () => {
    expect(attars).toHaveLength(16);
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

  it('prices a custom set as base + a little extra per Premium and Elite pick', () => {
    const classic = ['salma', 'armani', 'green-irani-bakhoor', 'jannatul-firdaus', 'chocolate-musk'];
    expect(getCustomPrice(classic)).toBe(CUSTOM_BASE_PRICE);
    // 2 Premium (Ahsas, Ameer) + 3 classic
    expect(getCustomPrice(['ahsas-al-arabian', 'ameer-al-oud', 'salma', 'armani', 'chocolate-musk'])).toBe(
      CUSTOM_BASE_PRICE + 2 * CUSTOM_PREMIUM_EXTRA,
    );
    // 2 Elite + 3 Premium is the most expensive allowed set
    const top = ['lattafa-khamrah', 'creed', 'ahsas-al-arabian', 'ameer-al-oud', 'vampire-blood'];
    expect(countElitePicks(top)).toBe(2);
    expect(getCustomPrice(top)).toBe(CUSTOM_BASE_PRICE + 2 * CUSTOM_ELITE_EXTRA + 3 * CUSTOM_PREMIUM_EXTRA);
    expect(getCustomPrice(top)).toBe(CUSTOM_MAX_PRICE);
  });

  it('allows at most two Elite attars in a custom set', () => {
    expect(isValidCustomSet(['lattafa-khamrah', 'creed', 'salma', 'armani', 'chocolate-musk'])).toBe(true);
    expect(isValidCustomSet(['lattafa-khamrah', 'creed', 'hawas-ice', 'armani', 'chocolate-musk'])).toBe(false);
  });

  it('never makes a custom set cheaper than the matching ready-made box', () => {
    const premium = combos.find((combo) => combo.slug === 'premium');
    expect(premium && getCustomPrice(premium.items)).toBeGreaterThan(premium?.price ?? 0);
    const regular = combos.find((combo) => combo.slug === 'regular');
    expect(regular && getCustomPrice(regular.items)).toBeGreaterThan(regular?.price ?? 0);
  });

  it('prices the Elite Package', () => {
    const elite = getCombo('elite');
    expect(elite?.price).toBe(ELITE_PRICE);
    expect(ELITE_PRICE).toBe(450);
    for (const slug of elite?.items ?? []) {
      const attar = getAttar(slug);
      expect(attar?.isElite, slug).toBe(true);
      expect(attar?.isPremium, slug).toBe(true);
    }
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
