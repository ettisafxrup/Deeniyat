import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Droplets, Gift, ShoppingBag, Star } from 'lucide-react';
import OptionToggle from '../components/ui/OptionToggle';
import { atorsData, comboPackages, getAtor, priceFor, BOTTLE_OPTIONS, SPRAY_EXTRA } from '../data/ators';

export default function AttarDetail({ onAddToCart }) {
  const { id } = useParams();
  const ator = getAtor(id);

  const [selectedSize, setSelectedSize] = useState('3ml');
  const [bottleType, setBottleType] = useState('Regular Roll-on');
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (!ator) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="font-serif text-4xl font-semibold text-brand-primary">Attar not found</h1>
        <p className="text-sm text-zinc-500">We couldn’t find that attar. It may have been renamed or removed.</p>
        <Link
          to="/shop"
          className="inline-block bg-brand-primary hover:bg-brand-emerald text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-colors"
        >
          See all attars
        </Link>
      </div>
    );
  }

  const sizes = Object.keys(ator.prices).map((size) => ({ id: size, label: `${size} · ${ator.prices[size]}৳` }));
  const finalPrice = priceFor(ator, selectedSize, bottleType);
  const foundIn = comboPackages.filter((pkg) => pkg.items?.includes(ator.name));
  const index = atorsData.findIndex((a) => a.id === ator.id);
  const more = [1, 2, 3, 4].map((step) => atorsData[(index + step) % atorsData.length]);

  const handleAdd = () => {
    onAddToCart?.({
      id: `${ator.id}-${selectedSize}-${bottleType}`,
      name: ator.name,
      finalPrice,
      selectedSize: `${selectedSize} · ${bottleType === 'Spray Bottle' ? 'Spray' : 'Roll-on'}`,
      image: ator.image,
      isCombo: false,
    });
    setJustAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-primary hover:text-brand-emerald transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> All attars
      </Link>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-14 items-start">
        {/* Photo */}
        <div className="relative rounded-3xl overflow-hidden bg-brand-sage border border-brand-accent/40 shadow-xl aspect-square">
          <img src={ator.image} alt={`${ator.name} attar`} className="w-full h-full object-cover" />
          {ator.isPremium && (
            <span className="absolute top-4 left-4 inline-flex items-center gap-1 bg-brand-accent text-brand-deep text-[11px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full shadow">
              <Star className="w-3.5 h-3.5 fill-current" /> Premium
            </span>
          )}
        </div>

        {/* Details */}
        <div>
          {ator.type && (
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-accent mb-2">{ator.type}</p>
          )}
          <h1 className="font-serif text-5xl sm:text-6xl font-semibold text-brand-primary leading-[1.05]">{ator.name}</h1>
          <p className="text-brand-accent font-semibold mt-2">{ator.bnName}</p>

          <div className="flex items-center gap-3 mt-5">
            <span className="h-px w-12 bg-brand-accent/60" />
            <svg width="14" height="14" viewBox="0 0 24 24" className="text-brand-accent" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 1l2.6 6.4L21 4.5l-2.9 6.4L23 12l-4.9 1.1L21 19.5l-6.4-2.9L12 23l-2.6-6.4L3 19.5l2.9-6.4L1 12l4.9-1.1L3 4.5l6.4 2.9z"
              />
            </svg>
            <span className="h-px w-12 bg-brand-accent/60" />
          </div>

          <p className="mt-5 text-base text-zinc-700 leading-relaxed">{ator.specialityEn}</p>

          {/* Quick facts */}
          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="bg-white border border-brand-primary/10 rounded-xl px-4 py-3">
              <dt className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Character</dt>
              <dd className="font-semibold text-brand-primary mt-0.5">{ator.type}</dd>
            </div>
            <div className="bg-white border border-brand-primary/10 rounded-xl px-4 py-3">
              <dt className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Collection</dt>
              <dd className="font-semibold text-brand-primary mt-0.5">{ator.isPremium ? 'Premium' : 'Classic'}</dd>
            </div>
            <div className="bg-white border border-brand-primary/10 rounded-xl px-4 py-3">
              <dt className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Sizes</dt>
              <dd className="font-semibold text-brand-primary mt-0.5">{Object.keys(ator.prices).join(' · ')}</dd>
            </div>
            <div className="bg-white border border-brand-primary/10 rounded-xl px-4 py-3">
              <dt className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Bottle</dt>
              <dd className="font-semibold text-brand-primary mt-0.5">Roll-on or spray</dd>
            </div>
          </dl>

          {/* Buy box */}
          <div className="mt-7 bg-white border border-brand-accent/50 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
            <OptionToggle label="Size" options={sizes} value={selectedSize} onChange={setSelectedSize} />
            <OptionToggle label="Bottle" options={BOTTLE_OPTIONS} value={bottleType} onChange={setBottleType} />
            <p className="text-[11px] text-zinc-500">A spray bottle adds {SPRAY_EXTRA}৳ to the price.</p>

            <div className="pt-4 border-t border-dashed border-brand-accent/40 flex items-center justify-between gap-4">
              <span className="font-serif text-4xl font-bold text-brand-primary">
                {finalPrice} <span className="text-sm font-sans font-bold text-zinc-400">BDT</span>
              </span>
              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex items-center gap-2 font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full transition-all cursor-pointer active:scale-95 ${
                  justAdded ? 'bg-brand-accent text-brand-deep' : 'bg-brand-primary hover:bg-brand-emerald text-white'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" /> Added to cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add to cart
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Good to know */}
          <ul className="mt-6 space-y-3 text-sm text-zinc-600">
            <li className="flex items-start gap-3">
              <Droplets className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
              Alcohol-free attar — raw perfume oil.
            </li>
            <li className="flex items-start gap-3">
              <Gift className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
              {foundIn.length > 0
                ? `Also inside our ${foundIn.map((p) => p.name).join(' and ')}, each with a free tasbih.`
                : 'Choose it as one of five in our Customized Package, which comes with a free tasbih.'}
            </li>
          </ul>
        </div>
      </div>

      {/* More attars */}
      <section className="mt-20">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-brand-primary">You may also like</h2>
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-primary hover:text-brand-emerald"
          >
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {more.map((item) => (
            <Link
              key={item.id}
              to={`/attar/${item.id}`}
              className="group bg-white border border-brand-primary/10 rounded-2xl overflow-hidden hover:shadow-lg hover:border-brand-accent/60 transition-all"
            >
              <div className="aspect-square overflow-hidden bg-brand-sage">
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <p className="font-serif text-xl font-semibold text-brand-primary leading-tight">{item.name}</p>
                <p className="text-xs text-zinc-500 mt-1">{item.type}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
