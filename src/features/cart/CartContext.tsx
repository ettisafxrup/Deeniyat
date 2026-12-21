import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  ALL_SIZES,
  getAttar,
  getAttarPrice,
  getCombo,
  getLineKey,
  getLineUnitPrice,
  isValidCustomSet,
} from '../../data/catalog';
import type { Bottle, CartLine, Size } from '../../data/types';

const CART_KEY = 'deeniyat.cart.v2';
const MAX_QUANTITY = 20;

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  addLine: (line: CartLine) => void;
  removeLine: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const isSize = (value: unknown): value is Size =>
  typeof value === 'string' && (ALL_SIZES as string[]).includes(value);
const isBottle = (value: unknown): value is Bottle =>
  value === 'roll-on' || value === 'spray' || value === 'perfume';

const sanitizeLine = (value: unknown): CartLine | null => {
  if (!value || typeof value !== 'object') return null;
  const line = value as Record<string, unknown>;
  const quantity = Math.min(
    MAX_QUANTITY,
    Math.max(1, Math.floor(Number(line.quantity)) || 1),
  );

  if (line.kind === 'attar') {
    if (typeof line.slug !== 'string') return null;
    const attar = getAttar(line.slug);
    if (!attar || !isSize(line.size) || !isBottle(line.bottle)) return null;
    // Drop lines whose size/bottle is no longer sold online (e.g. a price was removed).
    if (getAttarPrice(attar, line.size, line.bottle) === null) return null;
    return { kind: 'attar', slug: line.slug, size: line.size, bottle: line.bottle, quantity };
  }

  if (line.kind === 'combo') {
    if (line.slug !== 'regular' && line.slug !== 'premium' && line.slug !== 'elite') return null;
    if (!getCombo(line.slug)) return null;
    return { kind: 'combo', slug: line.slug, quantity };
  }

  if (line.kind === 'custom') {
    if (!Array.isArray(line.picks)) return null;
    const picks = line.picks.filter(
      (slug): slug is string => typeof slug === 'string' && Boolean(getAttar(slug)),
    );
    if (!isValidCustomSet(picks)) return null;
    return { kind: 'custom', picks, quantity };
  }

  return null;
};

const loadCart = (): CartLine[] => {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY) ?? '[]');
    if (!Array.isArray(stored)) return [];
    return stored.map(sanitizeLine).filter((line): line is CartLine => line !== null);
  } catch {
    return [];
  }
};

const mergeLine = (lines: CartLine[], next: CartLine): CartLine[] => {
  const key = getLineKey(next);
  const existing = lines.find((line) => getLineKey(line) === key);
  if (!existing) return [...lines, next];

  return lines.map((line) =>
    getLineKey(line) === key
      ? { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity + next.quantity) }
      : line,
  );
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be unavailable in private mode. The cart still works for this visit.
    }
  }, [lines]);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = lines.reduce(
      (sum, line) => sum + getLineUnitPrice(line) * line.quantity,
      0,
    );

    return {
      lines,
      count,
      subtotal,
      isOpen,
      addLine: (line) => setLines((current) => mergeLine(current, line)),
      removeLine: (key) =>
        setLines((current) => current.filter((line) => getLineKey(line) !== key)),
      setQuantity: (key, quantity) =>
        setLines((current) =>
          current
            .map((line) =>
              getLineKey(line) === key
                ? { ...line, quantity: Math.min(MAX_QUANTITY, Math.max(0, quantity)) }
                : line,
            )
            .filter((line) => line.quantity > 0),
        ),
      clearCart: () => setLines([]),
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
    };
  }, [lines, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
