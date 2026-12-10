const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const randomSegment = (length: number): string => {
  let value = '';
  for (let index = 0; index < length; index += 1) {
    value += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return value;
};

export const makeOrderId = (): string => {
  const now = new Date();
  const year = String(now.getFullYear()).slice(2);
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `DE-${year}${month}${day}-${randomSegment(4)}`;
};

export const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
