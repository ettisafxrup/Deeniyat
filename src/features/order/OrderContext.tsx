import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartLine } from '../../data/types';

type OrderMode = 'single' | 'cart';

type OrderContextValue = {
  isOpen: boolean;
  mode: OrderMode;
  singleLine: CartLine | null;
  openSingle: (line: CartLine) => void;
  openCart: () => void;
  close: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<OrderMode>('single');
  const [singleLine, setSingleLine] = useState<CartLine | null>(null);

  const openSingle = useCallback((line: CartLine) => {
    setSingleLine(line);
    setMode('single');
    setIsOpen(true);
  }, []);

  const openCart = useCallback(() => {
    setMode('cart');
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, mode, singleLine, openSingle, openCart, close }),
    [isOpen, mode, singleLine, openSingle, openCart, close],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder(): OrderContextValue {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrder must be used inside OrderProvider');
  return context;
}
