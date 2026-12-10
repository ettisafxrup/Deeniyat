import { describe, expect, it } from 'vitest';
import { cleanPhone, displayPhone, isBdPhone, normalizeBdPhone, toAsciiDigits } from './phone';

describe('phone helpers', () => {
  it('converts Bengali digits', () => {
    expect(toAsciiDigits('০১৭১২৩৪৫৬৭৮')).toBe('01712345678');
  });

  it('strips spaces, dashes and a leading plus', () => {
    expect(cleanPhone('+880 1711-308962')).toBe('8801711308962');
  });

  it('normalises local and international formats', () => {
    expect(normalizeBdPhone('01712345678')).toEqual({ local: '01712345678', intl: '8801712345678' });
    expect(normalizeBdPhone('+880 1712 345678')).toEqual({
      local: '01712345678',
      intl: '8801712345678',
    });
    expect(normalizeBdPhone('8801712345678')).toEqual({
      local: '01712345678',
      intl: '8801712345678',
    });
    expect(normalizeBdPhone('০১৭১২৩৪৫৬৭৮')).toEqual({
      local: '01712345678',
      intl: '8801712345678',
    });
  });

  it('rejects malformed numbers', () => {
    expect(isBdPhone('01212345678')).toBe(false);
    expect(isBdPhone('0171234567')).toBe(false);
    expect(isBdPhone('not a number')).toBe(false);
    expect(normalizeBdPhone('')).toBeNull();
  });

  it('formats a number for display', () => {
    expect(displayPhone('01712345678')).toBe('01712 345678');
  });
});
