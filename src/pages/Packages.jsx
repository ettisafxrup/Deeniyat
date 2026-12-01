import { SearchX } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import PackageCard from '../components/packages/PackageCard';
import { filterPackages } from '../data/ators';

export default function Packages({ onAddToCart, searchQuery = '' }) {
  const results = filterPackages(searchQuery);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
      <SectionHeading
        eyebrow="Gift sets"
        title="Special Combo Packages"
        subtitle="Five attars per set, each with a free tasbih. Choose a ready-made set or build your own."
      />

      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {results.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onAddToCart={onAddToCart} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-brand-primary/10 max-w-2xl mx-auto px-6">
          <SearchX className="w-10 h-10 text-brand-accent mx-auto mb-4" />
          <p className="font-serif text-2xl text-brand-primary">No combo matches your search</p>
          <p className="text-sm text-zinc-500 mt-2">Clear the search box to see every set.</p>
        </div>
      )}
    </div>
  );
}
