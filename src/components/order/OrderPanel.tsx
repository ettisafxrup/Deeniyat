import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { getOrderSubtotal } from '../../features/order/payload';
import { getLineKey, getLineSubtitle, getLineTitle } from '../../data/catalog';
import { useCart } from '../../features/cart/CartContext';
import { useOrder } from '../../features/order/OrderContext';
import { formatBdt } from '../../lib/format';

const OrderForm = lazy(() =>
  import('./OrderForm').then((module) => ({ default: module.OrderForm })),
);

export function OrderPanel() {
  const { isOpen, mode, singleLine, close } = useOrder();
  const { lines: cartLines } = useCart();

  const description =
    mode === 'single' && singleLine
      ? getLineSubtitle(singleLine)
      : cartLines.length > 0
        ? `${cartLines.length} item${cartLines.length === 1 ? '' : 's'} · ${formatBdt(getOrderSubtotal(cartLines))}`
        : 'Just a few details and you\'re done.';

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-forest-deep/50 backdrop-blur-[1px]" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-[81] flex w-full flex-col bg-paper shadow-[var(--shadow-drawer)] sm:max-w-[620px]">
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
            <div>
              <Dialog.Title className="font-display text-[26px] leading-none text-forest">
                {mode === 'single' ? 'Buy now' : 'Checkout'}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-[12px] text-ink-soft">
                {mode === 'single' && singleLine ? getLineTitle(singleLine) : description}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close order panel"
                className="press-sm rounded-full p-2 text-forest hover:bg-paper-2"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          <Suspense fallback={<PanelSkeleton />}>
            <OrderForm
              key={singleLine ? getLineKey(singleLine) : 'cart'}
              initialLine={singleLine}
              mode={mode}
              onDone={close}
            />
          </Suspense>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function PanelSkeleton() {
  return (
    <div className="flex-1 space-y-4 px-5 py-6 sm:px-6" aria-hidden="true">
      <div className="h-24 animate-pulse rounded-[2px] bg-paper-2" />
      <div className="h-4 w-24 animate-pulse rounded bg-paper-2" />
      <div className="grid grid-cols-2 gap-2">
        <div className="h-14 animate-pulse rounded-[2px] bg-paper-2" />
        <div className="h-14 animate-pulse rounded-[2px] bg-paper-2" />
      </div>
      <div className="h-11 animate-pulse rounded-[2px] bg-paper-2" />
      <div className="h-11 animate-pulse rounded-[2px] bg-paper-2" />
      <div className="h-28 animate-pulse rounded-[2px] bg-paper-2" />
    </div>
  );
}
