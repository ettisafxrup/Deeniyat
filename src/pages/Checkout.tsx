import { ArrowRight, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OrderForm } from '../components/order/OrderForm';
import { Container } from '../components/ui/Container';
import { Seo } from '../components/ui/Seo';
import { SITE } from '../data/site';
import { useCart } from '../features/cart/CartContext';
import { whatsappContactLink } from '../features/order/message';
import { formatBdt } from '../lib/format';

export default function Checkout() {
  const { count, subtotal } = useCart();

  return (
    <>
      <Seo title="Checkout" description="Finish your Deeniyat order — no account needed." path="/checkout" noIndex />

      <Container className="py-8 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="eyebrow">Checkout</p>
            <h1 className="mt-2 text-[clamp(2rem,4.5vw,3.2rem)] leading-none text-forest">
              Almost there.
            </h1>
            <p className="mt-2 text-[13px] text-ink-soft">
              {count === 0
                ? 'Your cart is empty right now.'
                : `${count} item${count === 1 ? '' : 's'} · ${formatBdt(subtotal)} before delivery`}
            </p>
          </div>
          <Link to="/shop" className="link-arrow">
            Continue shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="min-w-0">
            <OrderForm initialLine={null} mode="cart" embedded onDone={() => undefined} />
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28">
            <div className="border border-line bg-white p-5">
              <p className="eyebrow">Why order here</p>
              <ul className="mt-3 space-y-3 text-[12px] leading-relaxed text-ink-soft">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brass-ink" />
                  No account, password or app. Your details are only used to deliver this order.
                </li>
                <li className="flex items-start gap-2">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-brass-ink" />
                  Cash on delivery, bKash, or free pickup at BUET and KUET.
                </li>
                <li className="flex items-start gap-2">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brass-ink" />
                  We confirm every order personally on WhatsApp.
                </li>
              </ul>
            </div>

            <div className="border border-line bg-paper-2/50 p-5">
              <p className="text-[13px] font-semibold text-forest">Need help with the form?</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">
                Message us and we will place the order for you.
              </p>
              <a
                href={whatsappContactLink()}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary mt-3 w-full"
              >
                WhatsApp {SITE.whatsapp.display}
              </a>
            </div>

            <p className="px-1 text-[11px] leading-relaxed text-ink-soft/60">
              Delivery: ৳60 inside Dhaka, ৳120 outside Dhaka. We aim for 3 days inside Dhaka and 5
              days outside. If we miss the window, delivery is free.
            </p>
          </aside>
        </div>
      </Container>
    </>
  );
}
