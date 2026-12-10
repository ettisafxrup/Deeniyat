import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE } from '../../data/site';
import { whatsappContactLink } from '../../features/order/message';
import { Logo } from './Logo';

function FacebookIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.91h-2.33V22c4.78-.76 8.45-4.92 8.45-9.94Z" />
    </svg>
  );
}

const shopLinks = [
  { to: '/shop', label: 'All attars' },
  { to: '/combos', label: 'Combo packages' },
  { to: '/combos#custom', label: 'Build your own set' },
  { to: '/shop?family=woody', label: 'Woody & oud' },
  { to: '/shop?family=fresh', label: 'Fresh & aquatic' },
];

const helpLinks = [
  { to: '/story', label: 'Our story' },
  { to: '/delivery', label: 'Delivery & returns' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
  { to: '/privacy', label: 'Privacy' },
];

export function Footer() {
  return (
    <footer className="grain mt-20 bg-forest-deep text-paper">
      <div className="container-page relative z-10 pb-8 pt-14 sm:pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <Logo inverse variant="full" />
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-paper/65">
              Alcohol-free attar oils in 3ml and 6ml, made for everyday wear. Packed by us and
              delivered across Bangladesh.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] border border-paper/25 px-3 py-2 text-[12px] font-medium text-paper/80 transition-colors hover:border-brass-soft hover:text-brass-soft"
              >
                <FacebookIcon /> Facebook
              </a>
              <a
                href={whatsappContactLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] border border-paper/25 px-3 py-2 text-[12px] font-medium text-paper/80 transition-colors hover:border-brass-soft hover:text-brass-soft"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Shop
            </h3>
            <ul className="space-y-2.5 text-[13px] text-paper/65">
              {shopLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Help
            </h3>
            <ul className="space-y-2.5 text-[13px] text-paper/65">
              {helpLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Talk to us
            </h3>
            <div className="space-y-3 text-[13px] text-paper/65">
              <a
                href={`https://wa.me/${SITE.whatsapp.intl}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-paper"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brass-soft" />
                <span>
                  WhatsApp orders
                  <br />
                  <span className="font-semibold text-paper">{SITE.whatsapp.display}</span>
                </span>
              </a>
              <a
                href={`tel:+${SITE.phoneAlt.intl}`}
                className="flex items-start gap-2.5 transition-colors hover:text-paper"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass-soft" />
                <span>
                  Call
                  <br />
                  <span className="font-semibold text-paper">{SITE.phoneAlt.display}</span>
                </span>
              </a>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-soft" />
                <span>
                  Free pickup
                  <br />
                  <span className="font-semibold text-paper">BUET & KUET campuses</span>
                </span>
              </p>
              <p className="text-[12px] text-paper/50">bKash: {SITE.bkash.display}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-paper/15 pt-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <p lang="ar" dir="rtl" className="font-arabic text-[22px] leading-none text-brass-soft">
              جَزَاكُمُ ٱللَّٰهُ خَيْرًا
            </p>
            <p className="max-w-3xl text-[11px] leading-relaxed text-paper/65">
              Deeniyat is an independent Bangladeshi attar brand. Some product names describe a
              familiar scent profile; we are not affiliated with, endorsed by or connected to any
              designer fragrance house.
            </p>
            <p className="text-[11px] text-paper/60">
              © {new Date().getFullYear()} Deeniyat. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
