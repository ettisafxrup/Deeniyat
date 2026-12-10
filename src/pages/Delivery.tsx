import {
  Banknote,
  ClipboardCheck,
  MapPin,
  MessageCircle,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { Seo } from '../components/ui/Seo';
import { DELIVERY_OPTIONS } from '../data/catalog';
import { POLICIES, SITE } from '../data/site';
import { whatsappContactLink } from '../features/order/message';
import { formatBdt } from '../lib/format';

const policyIcons = [Truck, PackageCheck, RotateCcw, Banknote];

const bkashSteps = [
  'Place the order and choose bKash.',
  `Send the exact total to ${SITE.bkash.display}.`,
  'Enter the sender number and TrxID in the order form.',
  'We verify the TrxID, then dispatch your parcel.',
];

export default function Delivery() {
  return (
    <>
      <Seo
        title="Delivery and returns"
        description="Delivery inside Dhaka ৳60, outside Dhaka ৳120, free pickup at BUET and KUET. 3-day and 5-day delivery promise, damaged-parcel replacement and easy returns."
        path="/delivery"
      />

      <section className="border-b border-line bg-paper-2/40">
        <Container className="py-10 sm:py-14">
          <p className="eyebrow fade-up">Our commitment</p>
          <h1 className="fade-up mt-3 max-w-[18ch] text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.95] text-forest" style={{ animationDelay: '70ms' }}>
            Delivered safely. On time.
          </h1>
          <p className="fade-up mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft" style={{ animationDelay: '140ms' }}>
            Clear charges, a real delivery window and a person on WhatsApp if anything goes wrong.
            Here is exactly what we promise.
          </p>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <Reveal>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] text-forest">Delivery charges</h2>
          <div className="mt-5 overflow-hidden border border-line bg-white">
            <table className="w-full border-collapse text-left text-[13px]">
              <caption className="sr-only">Deeniyat delivery charges and time estimates</caption>
              <thead>
                <tr className="border-b border-line bg-paper-2/60">
                  <th scope="col" className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-olive">
                    Area
                  </th>
                  <th scope="col" className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-olive">
                    Charge
                  </th>
                  <th scope="col" className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-olive">
                    Estimate
                  </th>
                </tr>
              </thead>
              <tbody>
                {DELIVERY_OPTIONS.map((option) => (
                  <tr key={option.id} className="border-b border-line-soft last:border-0">
                    <td className="px-4 py-3">
                      <span className="block font-medium text-ink">{option.label}</span>
                      <span lang="bn" className="block text-[11px] text-ink-soft/60">
                        {option.labelBn}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-forest">
                      {option.charge === 0 ? 'Free' : formatBdt(option.charge)}
                    </td>
                    <td className="px-4 py-3 text-ink-soft">{option.estimate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-ink-soft/70">
            Delivery-time promises do not apply during natural disasters, strikes or other events
            outside our control. If we miss the window, the delivery charge is on us.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] text-forest">The fine print, in plain English</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {POLICIES.map((policy, index) => {
              const Icon = policyIcons[index] ?? ShieldCheck;
              return (
                <Reveal key={policy.title} className="h-full" delay={(index % 2) * 90}>
                  <article className="h-full border border-line bg-white p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper-2 text-forest">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-[21px] leading-tight text-forest">{policy.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {policy.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-soft">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-brass" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {'note' in policy && policy.note && (
                    <p className="mt-3 border-t border-line-soft pt-3 text-[11px] leading-relaxed text-ink-soft/60">
                      {policy.note}
                    </p>
                  )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="border border-line bg-white p-6">
            <p className="eyebrow">bKash in four steps</p>
            <ol className="mt-4 space-y-3">
              {bkashSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-[13px] leading-relaxed text-ink-soft">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-[10px] font-bold text-paper">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-4 flex items-start gap-2 border-t border-line-soft pt-4 text-[11px] leading-relaxed text-ink-soft/65">
              <ClipboardCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-ink" />
              The website cannot verify payments automatically. Check the TrxID against your bKash
              app before sending anything back.
            </p>
          </div>

          <div className="flex flex-col justify-between border border-line bg-forest-deep p-6 text-paper">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-soft">
                Need help with an order?
              </p>
              <p className="mt-3 font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-tight">
                Message us. A real person replies.
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-paper/65">
                Send your order ID and we will check the parcel, the payment or the return for you.
              </p>
            </div>
            <div className="mt-6 space-y-2">
              <a
                href={whatsappContactLink()}
                target="_blank"
                rel="noreferrer"
                className="btn btn-paper w-full"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp {SITE.whatsapp.display}
              </a>
              <a href={`tel:+${SITE.phoneAlt.intl}`} className="btn btn-secondary w-full border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-forest">
                Call {SITE.phoneAlt.display}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 border border-line bg-white p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper-2 text-forest">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-forest">Free campus pickup</p>
              <p className="text-[12px] text-ink-soft/70">BUET and KUET — choose pickup at checkout.</p>
            </div>
          </div>
          <Link to="/shop" className="btn btn-primary shrink-0">
            Start an order
          </Link>
        </Reveal>
      </Container>
    </>
  );
}
