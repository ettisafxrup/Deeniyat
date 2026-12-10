import { useState } from 'react';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../features/cart/CartContext';
import { SITE } from '../../data/site';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

const links = [
  { to: '/shop', label: 'Shop attars' },
  { to: '/combos', label: 'Combos' },
  { to: '/story', label: 'Our story' },
  { to: '/delivery', label: 'Delivery' },
  { to: '/faq', label: 'FAQ' },
];

export function Header() {
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-forest text-paper">
        <div className="container-page flex min-h-9 items-center justify-between gap-4 py-1.5 text-[11px] tracking-wide">
          <p className="truncate">{SITE.campuses}</p>
          <p className="hidden shrink-0 text-paper/70 sm:block">
            Cash on delivery · bKash · {SITE.serviceArea}
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
        <div className="container-page flex h-[68px] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `relative py-2 text-[13px] font-medium transition-colors ${
                        isActive
                          ? 'text-forest after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-forest'
                          : 'text-ink-soft hover:text-forest'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <Link
              to="/shop#search"
              aria-label="Search attars"
              className="rounded-full p-2.5 text-forest transition-colors hover:bg-paper-2"
            >
              <Search className="h-[18px] w-[18px]" />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
              className="relative rounded-full p-2.5 text-forest transition-colors hover:bg-paper-2"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brass px-1 text-[10px] font-bold leading-none text-forest-deep">
                  {count}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="rounded-full p-2.5 text-forest transition-colors hover:bg-paper-2 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}
