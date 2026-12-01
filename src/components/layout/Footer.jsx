import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';

const phones = [
  { display: '01522123642', intl: '8801522123642' },
  { display: '01711308962', intl: '8801711308962' },
];

function WhatsAppIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.126 1.532 5.862L.057 23.446a.5.5 0 0 0 .497.554h.056l5.736-1.503A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 0 1-5.017-1.378l-.36-.214-3.733.979.995-3.628-.235-.374A9.794 9.794 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z" />
    </svg>
  );
}

const ghostButton =
  'inline-flex items-center gap-1.5 border border-brand-accent/50 text-brand-accent-soft hover:bg-brand-accent hover:text-brand-deep hover:border-brand-accent transition-colors font-bold text-[11px] px-3 py-1.5 rounded-full';

export default function Footer() {
  return (
    <footer className="bg-brand-deep pattern-islamic text-white mt-8 border-t-4 border-brand-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-3 w-fit">
              <span className="w-12 h-12 rounded-full overflow-hidden bg-white border border-brand-accent/60 shrink-0">
                <img src="/logo.jpg" alt="Deeniyat Essence logo" className="w-full h-full object-cover" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-bold tracking-[0.18em]">DEENIYAT</span>
                <span className="text-[10px] text-brand-accent tracking-[0.4em] uppercase mt-1">Essence</span>
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              A Bangladeshi Islamic lifestyle brand of pure, alcohol-free attars — made to elevate your presence with
              honesty and care.
            </p>
            <a
              href="https://www.facebook.com/DEENIYAT.Official.25"
              target="_blank"
              rel="noopener noreferrer"
              className={ghostButton}
              aria-label="Visit our Facebook page"
            >
              <FacebookIcon /> Facebook
            </a>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-serif text-xl font-semibold text-brand-accent mb-4">Explore</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <Link to="/shop" className="hover:text-brand-accent transition-colors">Shop Attar</Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-brand-accent transition-colors">Combo Packages</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-accent transition-colors">Our Story</Link>
              </li>
              <li>
                <Link to="/policy" className="hover:text-brand-accent transition-colors">Delivery & Return Policy</Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-brand-accent transition-colors">Checkout</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl font-semibold text-brand-accent mb-4">Talk to us</h4>
            <p className="text-sm text-white/70 mb-4">Got questions? Reach us anytime.</p>
            <div className="space-y-4">
              {phones.map((p) => (
                <div key={p.intl} className="space-y-2">
                  <p className="font-semibold text-white tracking-wide">{p.display}</p>
                  <div className="flex gap-2">
                    <a
                      href={`https://wa.me/${p.intl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={ghostButton}
                    >
                      <WhatsAppIcon /> WhatsApp
                    </a>
                    <a href={`tel:+${p.intl}`} className={ghostButton}>
                      <Phone className="w-3.5 h-3.5" /> Call
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center space-y-1">
          <p lang="ar" dir="rtl" className="font-arabic text-brand-accent-soft text-xl">
            جَزَاكُمُ ٱللَّٰهُ خَيْرًا
          </p>
          <p className="text-[11px] text-white/50">&copy; {new Date().getFullYear()} Deeniyat Essence. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
