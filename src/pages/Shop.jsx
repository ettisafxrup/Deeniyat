import { Link, useLocation } from 'react-router-dom';
import { SearchX, ArrowRight } from 'lucide-react';
import Hero from '../components/home/Hero';
import SectionHeading from '../components/ui/SectionHeading';
import ProductCard from '../components/products/ProductCard';
import PackageCard from '../components/packages/PackageCard';
import { filterAtors, filterPackages } from '../data/ators';

export default function Shop({ onAddToCart, searchQuery = '' }) {
  const { pathname } = useLocation();
  const isSearching = searchQuery.trim() !== '';

  const atorResults = filterAtors(searchQuery);
  // Combos only appear on this page when the visitor is searching for them
  const packageResults = isSearching ? filterPackages(searchQuery) : [];
  const hasResults = atorResults.length > 0 || packageResults.length > 0;

  return (
    <>
      {pathname === '/' && !isSearching && <Hero />}

      <div id="collection" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 scroll-mt-28">
        {atorResults.length > 0 && (
          <section>
            <SectionHeading
              eyebrow={isSearching ? 'Search results' : 'The collection'}
              title={isSearching ? 'Matching Attars' : 'Premium Attar Collection'}
              subtitle={
                isSearching
                  ? undefined
                  : 'Alcohol-free attars in 3ml and 6ml, as a classic roll-on or a spray bottle.'
              }
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {atorResults.map((ator) => (
                <ProductCard key={ator.id} ator={ator} onAddToCart={onAddToCart} />
              ))}
            </div>
          </section>
        )}

        {packageResults.length > 0 && (
          <section className="mt-20">
            <SectionHeading eyebrow="Search results" title="Matching Combo Sets" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {packageResults.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} onAddToCart={onAddToCart} />
              ))}
            </div>
          </section>
        )}

        {!hasResults && (
          <div className="text-center py-16 bg-white rounded-2xl border border-brand-primary/10 max-w-2xl mx-auto px-6">
            <SearchX className="w-10 h-10 text-brand-accent mx-auto mb-4" />
            <p className="font-serif text-2xl text-brand-primary">No matches found</p>
            <p className="text-sm text-zinc-500 mt-2">Try another name or note — for example “oud”, “musk” or “floral”.</p>
          </div>
        )}

        {/* Combo teaser */}
        {!isSearching && (
          <section className="mt-20 relative overflow-hidden rounded-3xl bg-brand-deep pattern-islamic text-center px-6 py-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-accent mb-3">Gift sets</p>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
              Five attars. One free tasbih.
            </h3>
            <p className="text-white/70 text-sm mt-3 max-w-lg mx-auto">
              Our combo sets start at 300 BDT — a thoughtful gift for family, friends or yourself.
            </p>
            <Link
              to="/packages"
              className="mt-7 inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-soft text-brand-deep font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full transition-colors"
            >
              Explore combos <ArrowRight className="w-4 h-4" />
            </Link>
          </section>
        )}
      </div>
    </>
  );
}
