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
  getCompareAtPrice,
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
    // Perfume spray is not sold in 3/6 ml.
    expect(getAttarPrice(salma, '3ml', 'perfume')).toBeNull();
    expect(getAttarPrice(salma, '15ml', 'roll-on')).toBe(320);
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

describe('large sizes', () => {
  it('uses the partner price list and the perfume discount', () => {
    const ahsas = getAttar('ahsas-al-arabian')!;
    expect(getAttarPrice(ahsas, '15ml', 'roll-on')).toBe(430);
    expect(getAttarPrice(ahsas, '15ml', 'spray')).toBe(450);
    expect(getAttarPrice(ahsas, '15ml', 'perfume')).toBe(420);
    expect(getAttarPrice(ahsas, '100ml', 'perfume')).toBe(2110 - 90);
    const vampire = getAttar('vampire-blood')!;
    expect(getAttarPrice(vampire, '50ml', 'perfume')).toBe(880 - 70);
    const whiteOud = getAttar('white-oud')!;
    expect(getAttarPrice(whiteOud, '30ml', 'perfume')).toBe(800 - 50);
  });

  it('gives the same prices to the attars marked "same" in the list', () => {
    const same = [
      ['creed', 'ahsas-al-arabian'],
      ['green-irani-bakhoor', 'cool-water'],
      ['ameer-al-oud', 'cool-water'],
      ['dior-sauvage', 'white-oud'],
      ['bleu-de-chanel', 'white-oud'],
      ['jannatul-firdaus', 'cool-water'],
      ['chocolate-musk', 'cool-water'],
    ] as const;
    for (const [a, b] of same) {
      expect(getAttar(a)!.largePrices).toEqual(getAttar(b)!.largePrices);
    }
  });

  it('keeps every large-size price above the smaller one', () => {
    for (const attar of attars) {
      const sizes = ['15ml', '30ml', '50ml', '100ml'] as const;
      for (let i = 1; i < sizes.length; i += 1) {
        const prev = getAttarPrice(attar, sizes[i - 1], 'roll-on');
        const next = getAttarPrice(attar, sizes[i], 'roll-on');
        if (prev !== null && next !== null) expect(next).toBeGreaterThan(prev);
      }
    }
  });
});

describe('crossed-out prices', () => {
  it('saves 100/150/250/400 normally and 150/250/400/500 on Cool Water', () => {
    const ahsas = getAttar('ahsas-al-arabian')!;
    expect(getCompareAtPrice(ahsas, '15ml', 'roll-on')).toBe(530);
    expect(getCompareAtPrice(ahsas, '100ml', 'spray')).toBe(2110 + 400);
    const coolWater = getAttar('cool-water')!;
    expect(getCompareAtPrice(coolWater, '15ml', 'roll-on')).toBe(350 + 150);
    expect(getCompareAtPrice(coolWater, '100ml', 'roll-on')).toBe(1290 + 500);
    expect(getCompareAtPrice(ahsas, '3ml', 'roll-on')).toBeNull();
  });
  it('has Hawas Ice at the new prices', () => {
    const hawas = getAttar('hawas-ice')!;
    expect(getAttarPrice(hawas, '30ml', 'spray')).toBe(730);
    expect(getAttarPrice(hawas, '100ml', 'roll-on')).toBe(1520);
    // Every attar now has a price for every large size.
    for (const attar of attars) expect(getAttarPrice(attar, '100ml', 'roll-on')).not.toBeNull();
    const armani = getAttar('armani')!;
    expect(getAttarPrice(armani, '15ml', 'roll-on')).toBe(350 - 10);
    expect(getAttarPrice(armani, '100ml', 'spray')).toBe(1360 - 30);
  });
});
