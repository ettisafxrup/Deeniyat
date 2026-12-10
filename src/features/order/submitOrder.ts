import { SITE } from '../../data/site';
import type { OrderPayload } from './payload';

const TIMEOUT_MS = 20_000;

export async function submitOrder(payload: OrderPayload): Promise<void> {
  if (!SITE.orderEndpoint) {
    throw new Error('The order endpoint is not configured.');
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    await fetch(SITE.orderEndpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } finally {
    window.clearTimeout(timeout);
  }
}
