import { Check, CheckCircle2, Clipboard, MessageCircle, PackageCheck } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Seo } from '../components/ui/Seo';
import { readLastOrder } from '../features/order/lastOrder';
import { whatsappOrderLink } from '../features/order/message';
import { formatBdt } from '../lib/format';

export default function Confirmation() {
  const [order] = useState(readLastOrder);
  const [copied, setCopied] = useState(false);

  const copyOrderId = async () => {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(order.orderId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // The ID is visible on screen if the clipboard is blocked.
    }
  };

  if (!order) {
    return (
      <Container className="py-24 text-center">
        <p className="eyebrow">No recent order</p>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.5rem)] text-forest">Nothing to show here</h1>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-ink-soft">
          When you place an order, this page will show your order ID and summary. If you just
          ordered, check the WhatsApp message we sent you.
        </p>
        <Link to="/shop" className="btn btn-primary mt-6">
          Shop attars
        </Link>
      </Container>
    );
  }

  const firstName = order.name.trim().split(/\s+/)[0] || 'friend';

  return (
    <>
      <Seo title="Order received" path="/order/confirmation" noIndex />

      <Container className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <div className="relative mx-auto h-16 w-16">
              <span
                aria-hidden="true"
                className="confirm-ring absolute inset-0 rounded-full bg-success-soft"
              />
              <span className="confirm-pop relative flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success ring-1 ring-success/15">
                <CheckCircle2 className="confirm-draw h-8 w-8" />
              </span>
            </div>
            <p className="eyebrow fade-up mt-6" style={{ '--fade-delay': '180ms' } as CSSProperties}>
              Order received
            </p>
            <h1
              className="fade-up mt-2 text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02] text-forest"
              style={{ '--fade-delay': '260ms' } as CSSProperties}
            >
              JazakAllah khair, {firstName}.
            </h1>
            <p
              className="fade-up mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-ink-soft"
              style={{ '--fade-delay': '340ms' } as CSSProperties}
            >
              We&apos;ve got your order. We&apos;ll message you on WhatsApp at{' '}
              <strong className="font-semibold text-forest">{order.phone}</strong> to confirm the
              details before we send it out.
            </p>
          </div>

          <div
            className="fade-up mt-8 border border-line bg-white"
            style={{ '--fade-delay': '430ms' } as CSSProperties}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.14em] text-olive">Order ID</p>
                <p className="mt-0.5 font-display text-[22px] leading-none text-forest">
                  {order.orderId}
                </p>
              </div>
              <button
                type="button"
                onClick={copyOrderId}
                className="press-sm inline-flex items-center gap-1.5 border border-line px-3 py-2 text-[11px] font-medium text-forest hover:border-forest hover:bg-paper-2"
              >
                {copied ? <Check className="h-3 w-3" /> : <Clipboard className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy ID'}
              </button>
            </div>

            <div className="px-5 py-4">
              <ul className="divide-y divide-line-soft">
                {order.lines.map((text, index) => (
                  <li key={`${text}-${index}`} className="py-2 text-[13px] leading-relaxed text-ink-soft">
                    {text}
                  </li>
                ))}
              </ul>

              <dl className="mt-3 space-y-1.5 border-t border-line-soft pt-3 text-[12px]">
                <div className="flex justify-between text-ink-soft">
                  <dt>Subtotal</dt>
                  <dd>{formatBdt(order.subtotal)}</dd>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between font-semibold text-forest">
                    <dt>Promo {order.promoCode}</dt>
                    <dd>−{formatBdt(order.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-ink-soft">
                  <dt>Delivery · {order.deliveryName}</dt>
                  <dd>{order.deliveryCharge === 0 ? 'Free' : formatBdt(order.deliveryCharge)}</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-line-soft pt-2">
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-olive">
                    Total
                  </dt>
                  <dd className="font-display text-[28px] leading-none text-forest">
                    {formatBdt(order.total)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="grid gap-3 border-t border-line bg-paper-2/40 px-5 py-4 text-[12px] text-ink-soft sm:grid-cols-2">
              <p>
                <span className="block text-[10px] uppercase tracking-[0.14em] text-olive">Payment</span>
                <span className="mt-0.5 block">{order.paymentMethod}</span>
                {order.trxId ? <span className="block text-[11px] text-ink-soft/70">TrxID: {order.trxId}</span> : null}
              </p>
              <p>
                <span className="block text-[10px] uppercase tracking-[0.14em] text-olive">Deliver to</span>
                <span className="mt-0.5 block">{order.address}</span>
              </p>
            </div>
          </div>

          <div
            className="fade-up mt-5 flex flex-col gap-2 sm:flex-row"
            style={{ '--fade-delay': '520ms' } as CSSProperties}
          >
            <a
              href={whatsappOrderLink(order)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary flex-1"
            >
              <MessageCircle className="h-4 w-4" /> Confirm on WhatsApp
            </a>
            <Link to="/shop" className="btn btn-secondary flex-1">
              Keep shopping
            </Link>
          </div>

          <div
            className="fade-up mt-8 grid gap-4 border border-line bg-paper-2/40 p-5 sm:grid-cols-3"
            style={{ '--fade-delay': '600ms' } as CSSProperties}
          >
            {[
              ['We confirm', "We'll check your details (and payment, if you paid by bKash) on WhatsApp."],
              ['We pack', 'Your attar is packed carefully and handed to delivery.'],
              ['It reaches you', 'Usually within 3 days in Dhaka, 5 days outside.'],
            ].map(([title, text], index) => (
              <div key={title} className="flex items-start gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-[10px] font-bold text-paper">
                  {index + 1}
                </span>
                <div>
                  <p className="text-[12px] font-semibold text-forest">{title}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-ink-soft/75">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <p
            className="fade-up mt-5 flex items-center justify-center gap-2 text-center text-[11px] text-ink-soft/60"
            style={{ '--fade-delay': '680ms' } as CSSProperties}
          >
            <PackageCheck className="h-3.5 w-3.5" />
            Keep your order ID handy if you message us.
          </p>
        </div>
      </Container>
    </>
  );
}
