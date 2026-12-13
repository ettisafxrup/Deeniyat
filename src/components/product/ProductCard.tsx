import { ArrowRight, Gem, Plus, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getFromPrice } from '../../data/catalog';
import type { Attar } from '../../data/types';
import { useCart } from '../../features/cart/CartContext';
import { useOrder } from '../../features/order/OrderContext';
import { useToast } from '../ui/Toast';
import { formatBdt } from '../../lib/format';
import { prefetchRoute } from '../../lib/prefetch';
import { ProductImage } from '../ui/ProductImage';

export function ProductCard({ attar }: { attar: Attar }) {
  const { addLine, openCart } = useCart();
  const { openSingle } = useOrder();
  const { showToast } = useToast();

  const line = {
    kind: 'attar' as const,
    slug: attar.slug,
    size: '3ml' as const,
    bottle: 'roll-on' as const,
    quantity: 1,
  };

  const handleBuy = () => openSingle(line);

  const handleAdd = () => {
    addLine(line);
    showToast(`${attar.name} added to cart`, {
      actionLabel: 'View cart',
      onAction: openCart,
    });
  };

  return (
    <article className="group flex h-full min-w-0 flex-col">
      <Link
        to={`/attar/${attar.slug}`}
        onMouseEnter={() => prefetchRoute(`/attar/${attar.slug}`)}
        onFocus={() => prefetchRoute(`/attar/${attar.slug}`)}
        aria-label={`${attar.name} — view details`}
        className="relative block overflow-hidden rounded-[4px] border border-line bg-white transition-colors duration-300 hover:border-forest/45"
      >
        <ProductImage
          image={attar.image}
          sizes="(min-width: 1280px) 23vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 45vw"
          className="aspect-square"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {attar.isElite && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-[2px] border border-brass/60 bg-forest-deep/90 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-brass-soft sm:left-3 sm:top-3">
            <Gem className="h-3 w-3" /> Elite
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col pt-3">
        <h3 className="text-[17px] leading-tight text-forest sm:text-[19px]">
          <Link
            to={`/attar/${attar.slug}`}
            onMouseEnter={() => prefetchRoute(`/attar/${attar.slug}`)}
            onFocus={() => prefetchRoute(`/attar/${attar.slug}`)}
            className="title-link"
          >
            {attar.name}
          </Link>
        </h3>
        <div className="mt-0.5 flex items-baseline justify-between gap-2">
          <p lang="bn" className="min-w-0 truncate text-[12px] text-brass-ink">
            {attar.nameBn}
          </p>
          <p className="shrink-0 whitespace-nowrap text-[12px] font-semibold text-forest sm:text-[13px]">
            <span className="mr-0.5 text-[9px] font-normal uppercase tracking-[0.08em] text-olive">
              from
            </span>
            {formatBdt(getFromPrice(attar))}
          </p>
        </div>

        <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.12em] text-olive">
          {attar.character}
        </p>

        <Link
          to={`/attar/${attar.slug}`}
          onMouseEnter={() => prefetchRoute(`/attar/${attar.slug}`)}
          onFocus={() => prefetchRoute(`/attar/${attar.slug}`)}
          className="mt-1.5 inline-flex w-fit items-center gap-1 text-[11.5px] font-semibold text-forest underline decoration-brass/60 underline-offset-4 hover:decoration-forest"
        >
          Click to view details <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={handleBuy}
            className="btn btn-primary min-h-10 flex-1 px-3 py-2 text-[12px] sm:min-h-9"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> Buy now
          </button>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${attar.name} to cart`}
            title="Add to cart"
            className="press-sm group/add flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-line bg-white text-forest hover:border-forest hover:bg-forest hover:text-paper sm:h-9 sm:w-9"
          >
            <Plus className="h-4 w-4 transition-transform duration-300 group-hover/add:rotate-90" />
          </button>
        </div>
      </div>
    </article>
  );
}
