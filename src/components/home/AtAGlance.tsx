import { ArrowRight, Gem, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { attars, getFromPrice } from '../../data/catalog';
import { cn } from '../../lib/cn';
import { formatBdt } from '../../lib/format';
import { prefetchRoute } from '../../lib/prefetch';
import { ProductImage } from '../ui/ProductImage';

type AtAGlanceProps = {
  title?: string;
  className?: string;
};

/**
 * Every attar A–Z as a photo grid, so the whole range fits in one or two screens.
 * Tapping a bottle opens its page with notes, longevity and projection.
 */
export function AtAGlance({ title = 'Find your attar', className }: AtAGlanceProps) {
  return (
    <section aria-labelledby="glance-title" className={cn('border-b border-line bg-white', className)}>
      <div className="container-page py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <p className="eyebrow">All {attars.length} attars · A–Z</p>
            <h2
              id="glance-title"
              className="mt-2 text-[clamp(2rem,4vw,3rem)] leading-[1.02] text-forest"
            >
              {title}
            </h2>
            <p className="mt-2 max-w-md text-[14px] leading-relaxed text-ink-soft">
              Tap a bottle to see its notes, how long it lasts and how far it projects.
            </p>
          </div>
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.12em] text-ink-soft/75">
            <span className="inline-flex items-center gap-1.5">
              <Gem className="h-3.5 w-3.5 text-forest" /> Elite
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 fill-brass text-brass" /> Premium
            </span>
          </div>
        </div>

        <ul className="mt-7 grid grid-cols-4 gap-x-3 gap-y-6 sm:gap-x-4 md:grid-cols-6 lg:grid-cols-8">
          {attars.map((attar) => {
            const href = `/attar/${attar.slug}`;
            return (
              <li key={attar.slug}>
                <Link
                  to={href}
                  onMouseEnter={() => prefetchRoute(href)}
                  onFocus={() => prefetchRoute(href)}
                  className="group block text-center"
                >
                  <div className="relative">
                    <ProductImage
                      image={attar.image}
                      sizes="(min-width: 1024px) 12vw, (min-width: 768px) 16vw, 24vw"
                      className="aspect-square rounded-[6px] border border-line transition-colors duration-300 group-hover:border-forest/50"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    {(attar.isElite || attar.isPremium) && (
                      <span
                        className={cn(
                          'absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full shadow-sm sm:h-6 sm:w-6',
                          attar.isElite
                            ? 'border border-brass/70 bg-forest-deep text-brass-soft'
                            : 'bg-paper/95 text-brass',
                        )}
                        aria-label={attar.isElite ? 'Elite' : 'Premium'}
                      >
                        {attar.isElite ? (
                          <Gem className="h-3 w-3" />
                        ) : (
                          <Star className="h-3 w-3 fill-current" />
                        )}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-2 min-h-[2.4em] font-display text-[13px] leading-[1.2] text-forest sm:text-[15px]">
                    {attar.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-ink-soft sm:text-[12px]">
                    {formatBdt(getFromPrice(attar))}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex justify-center">
          <Link to="/shop" className="link-arrow">
            Shop all attars <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
