import type { OrderRecord } from './payload';

const LAST_ORDER_KEY = 'deeniyat.last-order.v1';

export const saveLastOrder = (order: OrderRecord): void => {
  try {
    sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  } catch {
    // sessionStorage can be unavailable. The confirmation page will show its empty state.
  }
};

export const readLastOrder = (): OrderRecord | null => {
  try {
    const raw = sessionStorage.getItem(LAST_ORDER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as OrderRecord;
    return parsed && typeof parsed.orderId === 'string' ? parsed : null;
  } catch {
    return null;
  }
};

export const clearLastOrder = (): void => {
  try {
    sessionStorage.removeItem(LAST_ORDER_KEY);
  } catch {
    // Ignore.
  }
};
