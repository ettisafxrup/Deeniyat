import { Gift, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAttar } from '../../data/catalog';
import type { Combo, ReadyComboSlug } from '../../data/types';
import { useCart } from '../../features/cart/CartContext';
import { useOrder } from '../../features/order/OrderContext';
import { formatBdt } from '../../lib/format';
import { useToast } from '../ui/Toast';
import { ProductImage } from '../ui/ProductImage';

export function ComboCard({ combo }: { combo: Combo }) {
  const { addLine, openCart } = useCart();
  const { openSingle } = useOrder();
  const { showToast } = useToast();

  if (combo.isCustom) return null;

  const line = { kind: 'combo' as const, slug: combo.slug as ReadyComboSlug, quantity: 1 };

  const handleAdd = () => {
    addLine(line);
    showToast(`${combo.name} added to cart`, {
      actionLabel: 'View cart',
      onAction: openCart,
    });
  };

  return (
    <article
      id={combo.slug}
      className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[4px] border border-line bg-white transition-colors duration-300 hover:border-forest/45"
    >
      <ProductImage
        image={combo.image}
        sizes="(min-width: 1024px) 45vw, 90vw"
        className="aspect-[16/10]"
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[28px] leading-none text-forest">{combo.name}</h3>
            <p lang="bn" className="mt-1 text-[13px] text-brass-ink">
              {combo.nameBn}
            </p>
          </div>
          <p className="shrink-0 text-right">
            <span className="block text-[10px] uppercase tracking-[0.14em] text-olive">set price</span>
            <span className="font-display text-[28px] leading-none text-forest">
              {formatBdt(combo.price)}
            </span>
          </p>
        </div>

        <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{combo.description}</p>

        <div className="mt-4 rounded-[2px] border border-line bg-paper px-4 py-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-olive">
            Inside the box
          </p>
          <ul className="space-y-1.5">
            {combo.items.map((slug) => {
              const attar = getAttar(slug);
              if (!attar) return null;
              return (
                <li key={slug} className="flex items-center justify-between gap-3 text-[13px]">
                  <Link to={`/attar/${slug}`} className="text-ink underline decoration-line underline-offset-4 hover:text-forest">
                    {attar.name}
                  </Link>
                  <span className="shrink-0 text-[11px] text-olive">{attar.character}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-4 flex items-center gap-2 text-[12px] font-medium text-forest">
          <Gift className="h-4 w-4 text-brass-ink" /> {combo.gift}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-5">
          <button type="button" onClick={() => openSingle(line)} className="btn btn-primary flex-1">
            <ShoppingBag className="h-4 w-4" /> Buy this set
          </button>
          <button type="button" onClick={handleAdd} className="btn btn-secondary">
            Add to cart
          </button>
        </div>
        <Link
          to="/delivery"
          className="mt-3 text-center text-[11px] text-ink-soft/70 underline decoration-line underline-offset-4 hover:text-forest"
        >
          Delivery and returns
        </Link>
      </div>
    </article>
  );
}
