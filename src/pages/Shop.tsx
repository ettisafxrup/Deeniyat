import { AtAGlance } from '../components/home/AtAGlance';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { useDeferredValue, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/product/ProductCard';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { Seo } from '../components/ui/Seo';
import { FAMILIES, FAMILY_LABELS, attars } from '../data/catalog';
import { SITE } from '../data/site';
import type { Family } from '../data/types';
import { filterAttars, type SortOption } from '../features/search/filters';
import { cn } from '../lib/cn';

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name A–Z' },
];

const isFamily = (value: string | null): value is Family | 'all' =>
  Boolean(value) && FAMILIES.some((family) => family.id === value);

const isSort = (value: string | null): value is SortOption =>
  SORT_OPTIONS.some((option) => option.id === value);

export default function Shop() {
  const [params, setParams] = useSearchParams();

  const query = params.get('q') ?? '';
  const family = isFamily(params.get('family')) ? (params.get('family') as Family | 'all') : 'all';
  const premiumOnly = params.get('premium') === '1';
  const sort = isSort(params.get('sort')) ? (params.get('sort') as SortOption) : 'featured';
  const deferredQuery = useDeferredValue(query);

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value === null || value === '') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const results = useMemo(
    () => filterAttars(attars, { query: deferredQuery, family, premiumOnly, sort }),
    [deferredQuery, family, premiumOnly, sort],
  );

  const hasFilters = Boolean(query) || family !== 'all' || premiumOnly || sort !== 'featured';
  const activeFamilyLabel = family === 'all' ? null : FAMILY_LABELS[family];

  return (
    <>
      <Seo
        title="Shop alcohol-free attars"
        description={`Browse all ${attars.length} Deeniyat attars — fresh, woody, sweet, floral and traditional. 3ml and 6ml, roll-on or spray, delivered across Bangladesh.`}
        path="/shop"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Deeniyat attar collection',
          numberOfItems: attars.length,
          itemListElement: attars.map((attar, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${SITE.url}/attar/${attar.slug}`,
            name: attar.name,
          })),
        }}
      />

      <section className="border-b border-line bg-paper-2/40">
        <Container className="py-10 sm:py-14">
          <p className="eyebrow fade-up">The collection</p>
          <div className="fade-up mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end" style={{ animationDelay: '70ms' }}>
            <div className="max-w-2xl">
              <h1 className="text-[clamp(2.15rem,4.2vw,3.5rem)] leading-[1.02] text-forest">
                {activeFamilyLabel ? `${activeFamilyLabel} attars` : 'The complete collection.'}
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                All alcohol-free, in 3ml and 6ml — classic roll-on or spray, whichever you prefer.
              </p>
            </div>
            <p className="shrink-0 pb-1 text-[12px] text-ink-soft/70">
              {results.length} of {attars.length} attars
            </p>
          </div>
        </Container>
      </section>

      <AtAGlance show="attars" title="All attars at a glance" />

      <Container className="py-8 sm:py-10">
        <div id="search" className="scroll-mt-28">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/50" />
              <input
                type="search"
                value={query}
                onChange={(event) => update('q', event.target.value)}
                placeholder="Search attars — try “oud”, “musk” or “rose”"
                aria-label="Search attars"
                className="field h-12 pl-10 pr-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => update('q', null)}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink-soft/60 transition-colors hover:bg-paper-2 hover:text-forest"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => update('premium', premiumOnly ? null : '1')}
                aria-pressed={premiumOnly}
                className={cn(
                  'press inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[12px] font-medium',
                  premiumOnly
                    ? 'border-forest bg-forest text-paper'
                    : 'border-line bg-white text-ink-soft hover:border-forest hover:text-forest',
                )}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" /> Premium only
              </button>

              <label className="sr-only" htmlFor="sort">
                Sort attars
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(event) => update('sort', event.target.value === 'featured' ? null : event.target.value)}
                className="field h-10 w-auto cursor-pointer py-0 text-[12px]"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {FAMILIES.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => update('family', option.id === 'all' ? null : option.id)}
                aria-pressed={family === option.id}
                className={cn(
                  'press rounded-full border px-3.5 py-1.5 text-[12px] font-medium',
                  family === option.id
                    ? 'border-forest bg-forest text-paper'
                    : 'border-line bg-white text-ink-soft hover:border-forest hover:text-forest',
                )}
              >
                {option.label}
              </button>
            ))}
            {hasFilters && (
              <button
                type="button"
                onClick={() => setParams(new URLSearchParams(), { replace: true })}
                className="rounded-full px-3 py-1.5 text-[12px] font-medium text-brass-ink underline underline-offset-4 hover:text-forest"
              >
                Clear all
              </button>
            )}
          </div>
        </div>

        {results.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((attar, index) => (
              <Reveal key={attar.slug} className="h-full" delay={(index % 4) * 60}>
                <ProductCard attar={attar} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mt-10 border border-line bg-white px-6 py-16 text-center">
            <Search className="mx-auto h-7 w-7 text-brass-ink" />
            <p className="mt-4 font-display text-[28px] text-forest">No attars match that search</p>
            <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-ink-soft">
              Try a shorter word or a different note, or just browse the full collection. If you’d
              like, we can also suggest a scent on WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => setParams(new URLSearchParams(), { replace: true })}
              className="btn btn-primary mt-5"
            >
              Show all attars
            </button>
          </Reveal>
        )}

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-5 border border-line bg-forest-deep p-6 text-paper sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-soft">
              Can’t decide?
            </p>
            <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.4rem)] leading-tight">
              Five attars, one gift box.
            </h2>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-paper/65">
              Combo sets start at ৳300 and come with a free tasbih. You can also build your own
              from any five attars.
            </p>
          </div>
          <Link to="/combos" className="btn btn-paper shrink-0">
            Explore combos <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </Container>
    </>
  );
}
