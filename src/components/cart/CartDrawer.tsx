import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  getLineImage,
  getLineKey,
  getLineSubtitle,
  getLineTitle,
  getLineUnitPrice,
} from '../../data/catalog';
import { useCart } from '../../features/cart/CartContext';
import { formatBdt } from '../../lib/format';
import { QuantityStepper } from '../ui/QuantityStepper';

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    lines,
    count,
    subtotal,
    removeLine,
    setQuantity,
  } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-forest-deep/45" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-[81] flex w-full max-w-md flex-col bg-paper shadow-[var(--shadow-drawer)]">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div>
              <Dialog.Title className="font-display text-[24px] leading-none text-forest">
                Your cart
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-[12px] text-ink-soft">
                {count === 0 ? 'Nothing here yet' : `${count} item${count === 1 ? '' : 's'}`}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close cart"
                className="rounded-full p-2 text-forest transition-colors hover:bg-paper-2"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {lines.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper-2 text-forest">
                  <ShoppingBag className="h-6 w-6" />
                </span>
                <p className="mt-4 font-display text-[24px] text-forest">Your cart is empty</p>
                <p className="mt-2 max-w-[260px] text-[13px] leading-relaxed text-ink-soft">
                  Add an attar or a combo set, or use Buy now to order a single item directly.
                </p>
                <button type="button" onClick={closeCart} className="btn btn-primary mt-5">
                  Continue shopping
                </button>
              </div>
            ) : (
              <ul className="space-y-4">
                {lines.map((line) => {
                  const key = getLineKey(line);
                  const image = getLineImage(line);
                  const unitPrice = getLineUnitPrice(line);
                  return (
                    <li key={key} className="flex gap-3 border-b border-line-soft pb-4 last:border-0">
                      <img
                        src={image.src}
                        srcSet={image.srcSet}
                        sizes="72px"
                        alt=""
                        width={72}
                        height={72}
                        loading="lazy"
                        decoding="async"
                        className="h-[72px] w-[72px] shrink-0 rounded-[2px] bg-paper-2 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[14px] font-semibold leading-tight text-ink">
                              {getLineTitle(line)}
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-ink-soft/80">
                              {getLineSubtitle(line)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeLine(key)}
                            aria-label={`Remove ${getLineTitle(line)}`}
                            className="-mr-1 shrink-0 rounded p-1 text-ink-soft/50 transition-colors hover:text-danger"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <QuantityStepper
                            value={line.quantity}
                            onChange={(value) => setQuantity(key, value)}
                            label="quantity"
                          />
                          <span className="text-[14px] font-semibold text-forest">
                            {formatBdt(unitPrice * line.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {lines.length > 0 && (
            <div className="border-t border-line bg-white px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-olive">
                  Subtotal
                </span>
                <span className="font-display text-[28px] leading-none text-forest">
                  {formatBdt(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-ink-soft/70">
                Delivery is added at checkout. Free pickup at BUET & KUET.
              </p>
              <button type="button" onClick={handleCheckout} className="btn btn-primary mt-4 w-full">
                Checkout <ArrowRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={closeCart} className="btn btn-ghost mt-1 w-full">
                Continue shopping
              </button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
