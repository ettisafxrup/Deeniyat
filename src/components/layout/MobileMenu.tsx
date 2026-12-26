import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { SITE } from '../../data/site';
import { whatsappContactLink } from '../../features/order/message';
import { prefetchRoute } from '../../lib/prefetch';
import { formatBdt } from '../../lib/format';
import { Logo } from './Logo';

const links = [
  { to: '/shop', label: 'Shop attars' },
  { to: '/inspired', label: 'Inspired Perfume' },
  { to: '/combos', label: 'Combos' },
  { to: '/story', label: 'Our story' },
  { to: '/delivery', label: 'Delivery & returns' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export function MobileMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-forest-deep/45" />
        <Dialog.Content className="fixed inset-y-0 left-0 z-[81] flex w-[min(92vw,420px)] flex-col bg-paper shadow-2xl">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Dialog.Title className="sr-only">Menu</Dialog.Title>
            <Logo />
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close menu"
                className="press-sm rounded-full p-2 text-forest hover:bg-paper-2"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-6">
            <Link
              to="/shop#search"
              onClick={() => onOpenChange(false)}
              className="mb-5 flex items-center gap-2.5 border border-line bg-white px-3.5 py-3 text-[13px] text-ink-soft transition-colors hover:border-forest hover:text-forest"
            >
              <Search className="h-4 w-4 text-brass-ink" aria-hidden="true" />
              Search attars, combos and gift sets
            </Link>

            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    onMouseEnter={() => prefetchRoute(link.to)}
                    onFocus={() => prefetchRoute(link.to)}
                    onClick={() => onOpenChange(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-line-soft py-4 text-[19px] transition-colors ${
                        isActive
                          ? 'font-medium text-forest'
                          : 'text-ink-soft hover:text-forest'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full transition-colors ${
                              isActive ? 'bg-brass' : 'bg-transparent'
                            }`}
                          />
                          {link.label}
                        </span>
                        <ArrowRight
                          className={`h-4 w-4 transition-colors ${
                            isActive ? 'text-brass-ink' : 'text-brass-ink/55'
                          }`}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-6 border border-line bg-paper-2/60 px-4 py-3 text-[12px] leading-relaxed text-ink-soft">
              <p className="font-semibold text-forest">{SITE.campuses}</p>
              <p className="mt-1">
                Cash on delivery, bKash, or collect your order on campus. Delivery from{' '}
                {formatBdt(60)} inside Dhaka.
              </p>
            </div>

            <div className="mt-8 rounded-[4px] border border-line bg-white p-4">
              <p className="eyebrow mb-2">Need help?</p>
              <p className="text-[13px] leading-relaxed text-ink-soft">
                Message us on WhatsApp. We confirm every order personally.
              </p>
              <a
                href={whatsappContactLink()}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary mt-4 w-full"
              >
                WhatsApp {SITE.whatsapp.display}
              </a>
              <a href={`tel:+${SITE.phoneAlt.intl}`} className="btn btn-secondary mt-2 w-full">
                Call {SITE.phoneAlt.display}
              </a>
            </div>
          </nav>

          <div className="border-t border-line px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
            <Link
              to="/shop"
              onClick={() => onOpenChange(false)}
              className="btn btn-primary w-full"
            >
              Shop the collection
            </Link>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
