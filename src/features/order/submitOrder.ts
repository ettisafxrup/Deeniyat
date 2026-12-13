import { SITE } from '../../data/site';
import type { OrderPayload } from './payload';

const TIMEOUT_MS = 20_000;
const RETRY_DELAY_MS = 1_500;

type EndpointReply = { ok?: boolean; error?: string; duplicate?: boolean };

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

async function postOnce(payload: OrderPayload): Promise<EndpointReply> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    // text/plain keeps this a "simple" request (no CORS preflight). Apps Script replies with
    // Access-Control-Allow-Origin: *, so we can read whether the row was really saved.
    const response = await fetch(SITE.orderEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      redirect: 'follow',
    });

    if (!response.ok) throw new Error(`Order endpoint answered ${response.status}.`);

    const text = await response.text();
    try {
      return JSON.parse(text) as EndpointReply;
    } catch {
      // Apps Script sends an HTML page when the script itself crashes or the deployment is gone.
      throw new Error('Order endpoint did not return JSON.');
    }
  } finally {
    window.clearTimeout(timeout);
  }
}

/**
 * Sends the order to the Google Sheet and resolves only when the sheet confirms it was saved.
 * A dropped connection is retried once; that is safe because the sheet ignores a repeated order ID.
 */
export async function submitOrder(payload: OrderPayload): Promise<void> {
  if (!SITE.orderEndpoint) {
    throw new Error('The order endpoint is not configured.');
  }

  let reply: EndpointReply;
  try {
    reply = await postOnce(payload);
  } catch (error) {
    // Only retry network-level failures (TypeError), not timeouts or bad replies.
    if (!(error instanceof TypeError)) throw error;
    await wait(RETRY_DELAY_MS);
    reply = await postOnce(payload);
  }

  if (!reply.ok) {
    throw new Error(reply.error || 'The order sheet did not accept the order.');
  }
}
