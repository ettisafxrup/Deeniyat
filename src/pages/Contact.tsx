import { InstagramIcon } from '../components/ui/SocialIcons';
import {
  ArrowRight,
  Banknote,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Seo } from '../components/ui/Seo';
import { SITE } from '../data/site';
import { whatsappContactLink } from '../features/order/message';

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description="Message Deeniyat on WhatsApp, call, or send us a message on Facebook. bKash payments, free pickup at BUET and KUET, delivery across Bangladesh."
        path="/contact"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Deeniyat',
          mainEntity: {
            '@type': 'Organization',
            name: 'Deeniyat',
            telephone: `+${SITE.whatsapp.intl}`,
            sameAs: [SITE.facebook, SITE.instagram],
          },
        }}
      />

      <section className="border-b border-line">
        <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="fade-up">
            <p className="eyebrow">Talk to us</p>
            <h1 className="mt-3 max-w-[15ch] text-[clamp(2.8rem,6.5vw,5rem)] leading-[0.95] text-forest">
              A real person is on the other side.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              Ask about a scent, change an address, check an order or request a larger bottle. We
              usually reply on WhatsApp first.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappContactLink()}
                target="_blank"
                rel="noreferrer"
                className="group border border-line bg-white p-4 transition-colors hover:border-forest"
              >
                <MessageCircle className="h-5 w-5 text-brass-ink" />
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-olive">WhatsApp</p>
                <p className="mt-1 font-display text-[24px] leading-none text-forest">
                  {SITE.whatsapp.display}
                </p>
                <p className="mt-2 flex items-center gap-1 text-[11px] font-medium text-forest">
                  Message us <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </p>
              </a>

              <a
                href={`tel:+${SITE.phoneAlt.intl}`}
                className="group border border-line bg-white p-4 transition-colors hover:border-forest"
              >
                <Phone className="h-5 w-5 text-brass-ink" />
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-olive">Call</p>
                <p className="mt-1 font-display text-[24px] leading-none text-forest">
                  {SITE.phoneAlt.display}
                </p>
                <p className="mt-2 flex items-center gap-1 text-[11px] font-medium text-forest">
                  Call now <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </p>
              </a>

              <a
                href={SITE.facebook}
                target="_blank"
                rel="noreferrer"
                className="group border border-line bg-white p-4 transition-colors hover:border-forest"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="text-brass-ink"
                >
                  <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.91h-2.33V22c4.78-.76 8.45-4.92 8.45-9.94Z" />
                </svg>
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-olive">Facebook</p>
                <p className="mt-1 text-[15px] font-semibold text-forest">DEENIYAT Official</p>
                <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-forest">
                  Visit the page <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </p>
              </a>

              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="group border border-line bg-white p-4 transition-colors hover:border-forest"
              >
                <InstagramIcon size={20} className="text-brass-ink" />
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-olive">Instagram</p>
                <p className="mt-1 text-[15px] font-semibold text-forest">@deeniyat_fragrance</p>
                <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-forest">
                  Follow @deeniyat_fragrance <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </p>
              </a>

              <div className="border border-line bg-white p-4">
                <Banknote className="h-5 w-5 text-brass-ink" />
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-olive">bKash</p>
                <p className="mt-1 font-display text-[24px] leading-none text-forest">
                  {SITE.bkash.display}
                </p>
                <p className="mt-2 text-[11px] text-ink-soft/70">Send money, then share the TrxID.</p>
              </div>
            </div>
          </div>

          <div className="fade-up space-y-4" style={{ animationDelay: '140ms' }}>
            <div className="border border-line bg-forest-deep p-6 text-paper">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-soft">
                Order in under a minute
              </p>
              <ol className="mt-4 space-y-4">
                {[
                  ['Choose', 'Pick an attar or a combo set.'],
                  ['Fill', 'Name, phone and address. No account.'],
                  ['Confirm', 'We reply on WhatsApp and send the parcel.'],
                ].map(([title, text], index) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-paper/25 text-[11px] font-bold text-brass-soft">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold">{title}</p>
                      <p className="mt-0.5 text-[12px] leading-relaxed text-paper/70">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link to="/shop" className="btn btn-paper mt-5 w-full">
                <ShoppingBag className="h-4 w-4" /> Start shopping
              </Link>
            </div>

            <div className="border border-line bg-white p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper-2 text-forest">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-forest">Free campus pickup</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">
                    BUET and KUET students can choose free handover at checkout. Tell us your hall
                    or department in the order form.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
