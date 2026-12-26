import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Search, ShoppingBag } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../features/cart/CartContext';
import { SITE } from '../../data/site';
import { whatsappContactLink } from '../../features/order/message';
import { prefetchRoute } from '../../lib/prefetch';
import { cn } from '../../lib/cn';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

const links = [
  { to: '/shop', label: 'Shop attars' },
  { to: '/inspired', label: 'Inspired Perfume' },
  { to: '/combos', label: 'Combos' },
  { to: '/story', label: 'Our story' },
  { to: '/delivery', label: 'Delivery' },
  { to: '/faq', label: 'FAQ' },
];

export function Header() {
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="border-b border-paper/10 bg-forest-deep py-1 text-center">
        <p lang="ar" dir="rtl" className="font-arabic text-[15px] leading-6 text-brass-soft sm:text-[16px]">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
        <span className="sr-only">In the name of Allah, the Most Gracious, the Most Merciful</span>
      </div>
      <div className="bg-forest text-paper">
        <div className="container-page flex min-h-9 items-center justify-between gap-4 py-1.5 text-[11px] tracking-wide">
          <p className="truncate">{SITE.campuses}</p>
          <div className="flex shrink-0 items-center gap-4">
            <Link
              to="/delivery"
              className="hidden text-paper/70 transition-colors hover:text-paper sm:inline"
            >
              Delivery &amp; payment
            </Link>
            <a
              href={whatsappContactLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-brass-soft"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp</span>
              <span className="tabular-nums">{SITE.whatsapp.display}</span>
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-40 border-b bg-paper/95 backdrop-blur transition-[box-shadow,border-color] duration-300 supports-[backdrop-filter]:bg-paper/85',
          scrolled
            ? 'border-line shadow-[0_16px_40px_-32px_rgba(11,36,25,0.6)]'
            : 'border-line-soft',
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[72px] sm:gap-6">
          <Logo />

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex h-[72px] items-stretch gap-8">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    onMouseEnter={() => prefetchRoute(link.to)}
                    onFocus={() => prefetchRoute(link.to)}
                    className={({ isActive }) =>
                      cn(
                        'group relative flex h-full items-center text-[13px] font-medium transition-colors',
                        isActive ? 'text-forest' : 'text-ink-soft hover:text-forest',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {link.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            'absolute inset-x-0 bottom-[19px] h-[1.5px] origin-left bg-forest transition-transform duration-300',
                            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                          )}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <Link
              to="/shop#search"
              onMouseEnter={() => prefetchRoute('/shop')}
              onFocus={() => prefetchRoute('/shop')}
              aria-label="Search attars"
              title="Search attars"
              className="press-sm flex items-center gap-2 rounded-[2px] p-2.5 text-forest hover:bg-paper-2"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
              <span className="hidden text-[12px] font-medium xl:inline">Search</span>
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
              className="press-sm flex items-center gap-2 rounded-[2px] p-2.5 text-forest hover:bg-paper-2"
            >
              <span className="relative">
                <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
                {count > 0 && (
                  <span
                    key={count}
                    aria-hidden="true"
                    className="animate-badge-pop absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brass px-1 text-[10px] font-bold leading-none text-forest-deep"
                  >
                    {count}
                  </span>
                )}
              </span>
              <span className="hidden text-[12px] font-medium sm:inline">Cart</span>
            </button>

            <span aria-hidden="true" className="mx-0.5 hidden h-5 w-px bg-line sm:block" />

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="press-sm rounded-[2px] p-2.5 text-forest hover:bg-paper-2 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}
