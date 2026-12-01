import { useEffect, useRef, useState } from 'react';
import { ShoppingBag, Check, Star } from 'lucide-react';

const SPRAY_EXTRA = 30;
const BOTTLES = [
  { id: 'Regular Roll-on', label: 'Roll-on' },
  { id: 'Spray Bottle', label: `Spray +${SPRAY_EXTRA}৳` },
];

function Toggle({ label, options, value, onChange }) {
  return (
    <div>
      <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 block mb-1.5">{label}</span>
      <div className="flex gap-1.5">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={value === opt.id}
            onClick={() => onChange(opt.id)}
            className={`flex-1 text-[11px] font-semibold py-1.5 px-2 rounded-full border transition-all cursor-pointer ${
              value === opt.id
                ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                : 'bg-white text-zinc-600 border-zinc-200 hover:border-brand-accent'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProductCard({ ator, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState('3ml');
  const [bottleType, setBottleType] = useState('Regular Roll-on');
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const sizes = Object.keys(ator.prices).map((size) => ({ id: size, label: size }));
  const basePrice = ator.prices[selectedSize] ?? 0;
  const finalPrice = basePrice + (bottleType === 'Spray Bottle' ? SPRAY_EXTRA : 0);

  const handleAddClick = () => {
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
    <article className="group bg-white border border-brand-primary/10 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-brand-accent/60 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-brand-sage">
        <img
          src={ator.image}
          alt={`${ator.name} attar`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {ator.isPremium && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-brand-accent text-brand-deep text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
            <Star className="w-3 h-3 fill-current" /> Premium
          </span>
        )}
        {ator.type && (
          <span className="absolute bottom-3 left-3 bg-brand-deep/80 backdrop-blur text-white text-[10px] font-semibold tracking-wide px-2.5 py-1 rounded-full">
            {ator.type}
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1 gap-4">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-brand-primary leading-tight">{ator.name}</h3>
          <p className="text-xs text-brand-accent font-semibold mt-0.5">{ator.bnName}</p>
          <p className="text-xs text-zinc-500 leading-relaxed mt-2 line-clamp-3">{ator.specialityEn}</p>
        </div>

        <div className="space-y-3 mt-auto">
          <Toggle label="Size" options={sizes} value={selectedSize} onChange={setSelectedSize} />
          <Toggle label="Bottle" options={BOTTLES} value={bottleType} onChange={setBottleType} />
        </div>

        <div className="pt-4 border-t border-dashed border-brand-accent/40 flex items-center justify-between gap-3">
          <span className="font-serif text-2xl font-bold text-brand-primary">
            {finalPrice} <span className="text-xs font-sans font-bold text-zinc-400">BDT</span>
          </span>

          <button
            onClick={handleAddClick}
            type="button"
            className={`inline-flex items-center gap-1.5 font-bold text-[11px] uppercase tracking-widest px-4 py-2.5 rounded-full transition-all cursor-pointer active:scale-95 ${
              justAdded
                ? 'bg-brand-accent text-brand-deep'
                : 'bg-brand-primary hover:bg-brand-emerald text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
