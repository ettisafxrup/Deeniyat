const BENGALI_DIGITS = '০১২৩৪৫৬৭৮৯';

export const toAsciiDigits = (value: string): string =>
  value.replace(/[০-৯]/g, (digit) => String(BENGALI_DIGITS.indexOf(digit)));

export const cleanPhone = (value: string): string =>
  toAsciiDigits(value).replace(/[\s\-()]/g, '').replace(/^\+/, '');

const BD_PHONE = /^01[3-9]\d{8}$/;

export type NormalizedPhone = {
  local: string;
  intl: string;
};

export const normalizeBdPhone = (raw: string): NormalizedPhone | null => {
  const digits = cleanPhone(raw);
  const local = digits.startsWith('880')
    ? `0${digits.slice(3)}`
    : digits.startsWith('88')
      ? `0${digits.slice(2)}`
      : digits;

  if (!BD_PHONE.test(local)) return null;
  return { local, intl: `88${local}` };
};

export const displayPhone = (local: string): string =>
  local.length === 11 ? `${local.slice(0, 5)} ${local.slice(5)}` : local;

export const isBdPhone = (raw: string): boolean => normalizeBdPhone(raw) !== null;
