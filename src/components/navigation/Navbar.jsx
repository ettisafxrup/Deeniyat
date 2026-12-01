import { ShoppingBag, Search, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop Attar' },
  { to: '/packages', label: 'Combos' },
  { to: '/about', label: 'Our Story' },
];

export default function Navbar({ cartItemsCount, onCartOpen, searchQuery, setSearchQuery }) {
  const { pathname } = useLocation();
  const showSearch = ['/', '/shop', '/packages'].includes(pathname);

  const cartButton = (
    <button
      onClick={onCartOpen}
      type="button"
      aria-label={`Open cart, ${cartItemsCount} item${cartItemsCount === 1 ? '' : 's'}`}
      className="relative p-2.5 rounded-full text-brand-primary hover:bg-brand-sage transition-colors cursor-pointer active:scale-95"
    >
      <ShoppingBag className="w-5 h-5" />
      {cartItemsCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 bg-brand-accent text-brand-deep font-black text-[10px] min-w-5 h-5 px-1 flex items-center justify-center rounded-full border-2 border-white">
          {cartItemsCount}
        </span>
      )}
    </button>
  );

  return (
    <>
      {/* Bismillah strip (scrolls away) */}
      <div className="bg-brand-deep pattern-islamic text-center py-1.5 px-4">
        <p lang="ar" dir="rtl" className="font-arabic text-brand-accent-soft text-base sm:text-lg leading-none">
          بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
      </div>

      <header className="sticky top-0 z-40 w-full bg-brand-light/95 backdrop-blur border-b border-brand-accent/30 shadow-sm">
        <nav>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 select-none group shrink-0">
            <span className="w-11 h-11 rounded-full overflow-hidden border border-brand-accent/60 bg-white shrink-0">
              <img src="/logo.jpg" alt="Deeniyat Essence logo" className="w-full h-full object-cover" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-bold tracking-[0.18em] text-brand-primary group-hover:text-brand-emerald transition-colors">
                DEENIYAT
              </span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand-accent font-bold mt-1 pl-0.5">
                Essence
              </span>
            </span>
          </Link>

          {/* Cart (mobile sits beside logo; desktop at far right) */}
          <div className="sm:hidden">{cartButton}</div>

          {/* Links */}
          <ul className="order-3 sm:order-2 w-full sm:w-auto flex items-center justify-center gap-1 sm:gap-2 text-sm font-semibold">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `relative px-3 py-2 whitespace-nowrap transition-colors after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:transition-all ${
                      isActive
                        ? 'text-brand-primary after:bg-brand-accent'
                        : 'text-zinc-600 hover:text-brand-primary after:bg-transparent hover:after:bg-brand-accent/50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden sm:block order-3">{cartButton}</div>
        </div>

        </nav>
      </header>

      {/* Search (scrolls away so the sticky bar stays compact on phones) */}
      {showSearch && (
        <div className="bg-brand-light border-b border-brand-accent/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3">
            <div className="relative max-w-xl mx-auto">
              <Search className="w-4 h-4 text-brand-primary/50 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search attars, notes or combos…"
                aria-label="Search products"
                className="w-full bg-white border border-brand-primary/15 rounded-full pl-11 pr-10 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-zinc-400 hover:text-brand-primary hover:bg-brand-sage cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
