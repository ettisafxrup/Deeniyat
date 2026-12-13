import { ArrowRight, Gem, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  LONGEVITY_LABELS,
  PROJECTION_LABELS,
  attars,
  combos,
  getCustomPrice,
  getFromPrice,
} from '../../data/catalog';
import { formatBdt } from '../../lib/format';
import { cn } from '../../lib/cn';
import { prefetchRoute } from '../../lib/prefetch';

type AtAGlanceProps = {
  /** Which lists to show. Defaults to both. */
  show?: 'all' | 'attars' | 'combos';
  title?: string;
  className?: string;
};

// The cheapest custom set is five non-premium attars
const CUSTOM_FROM = getCustomPrice([]);

/**
 * One compact block with every attar (A–Z) and every combo, so a visitor can see the whole
 * range and its prices at one glance. Each entry links to its full details further on.
 */
export function AtAGlance({ show = 'all', title = 'Everything at a glance', className }: AtAGlanceProps) {
  const showAttars = show !== 'combos';
  const showCombos = show !== 'attars';

  return (
    <section aria-labelledby="glance-title" className={cn('border-b border-line bg-white', className)}>
      <div className="container-page py-6 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">At a glance</p>
            <h2 id="glance-title" className="mt-1 text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-forest">
              {title}
            </h2>
          </div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-soft/75">
            <span className="inline-flex items-center gap-1">
              <Gem className="h-3 w-3 text-forest" /> Elite
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3 fill-brass text-brass" /> Premium
            </span>
            <span>Tap any name for notes, longevity and projection</span>
          </p>
        </div>

        {showCombos && (
          <div className="mt-5">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-olive">
              Combo packs
            </p>
            <ul className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {combos.map((combo) => {
                const href = `/combos#${combo.slug}`;
                return (
                  <li key={combo.slug}>
                    <Link
                      to={href}
                      onMouseEnter={() => prefetchRoute('/combos')}
                      className="group flex h-full items-center justify-between gap-2 border border-line bg-paper px-3 py-2.5 transition-colors hover:border-forest"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-semibold text-forest">
                          {combo.name}
                        </span>
                        <span className="block text-[11px] text-ink-soft/70">
                          {combo.isCustom ? 'Any 5 attars' : '5 attars'} · {combo.gift.toLowerCase()}
                        </span>
                      </span>
                      <span className="shrink-0 text-right font-display text-[20px] leading-none text-forest">
                        {combo.isCustom && (
                          <span className="block text-[9px] font-sans uppercase tracking-[0.1em] text-olive">
                            from
                          </span>
                        )}
                        {formatBdt(combo.isCustom ? CUSTOM_FROM : combo.price)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {showAttars && (
          <div className="mt-5">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-olive">
              All {attars.length} attars · A–Z
            </p>
            <ul className="grid grid-cols-1 gap-x-4 sm:grid-cols-2 lg:grid-cols-4">
              {attars.map((attar) => {
                const href = `/attar/${attar.slug}`;
                return (
                  <li key={attar.slug} className="border-b border-line/70">
                    <Link
                      to={href}
                      onMouseEnter={() => prefetchRoute(href)}
                      onFocus={() => prefetchRoute(href)}
                      className="group flex items-center gap-3 py-2"
                    >
                      {attar.image.thumb && (
                        <img
                          src={attar.image.thumb}
                          alt=""
                          width={32}
                          height={40}
                          loading="lazy"
                          className="h-10 w-8 shrink-0 rounded-[2px] object-cover"
                        />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1 text-[13px] font-semibold text-forest group-hover:underline">
                          <span className="truncate">{attar.name}</span>
                          {attar.isElite ? (
                            <Gem className="h-3 w-3 shrink-0 text-forest" aria-label="Elite" />
                          ) : attar.isPremium ? (
                            <Star className="h-3 w-3 shrink-0 fill-brass text-brass" aria-label="Premium" />
                          ) : null}
                        </span>
                        <span className="block truncate text-[10.5px] text-ink-soft/70">
                          Lasts {LONGEVITY_LABELS[attar.longevity]} ·{' '}
                          {PROJECTION_LABELS[attar.projection].toLowerCase()}
                        </span>
                      </span>
                      <span className="shrink-0 text-right text-[12px] font-semibold text-forest">
                        <span className="mr-0.5 text-[9px] font-normal uppercase tracking-[0.08em] text-olive">
                          from
                        </span>
                        {formatBdt(getFromPrice(attar))}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[12px]">
          {showAttars && (
            <Link to="/shop" className="link-arrow">
              Shop all attars <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
          {showCombos && (
            <Link to="/combos" className="link-arrow">
              See combo details <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
