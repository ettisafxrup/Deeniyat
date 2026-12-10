import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms, applied while the fade-up transition runs. */
  delay?: number;
};

/*
 * One shared IntersectionObserver for the whole page. Reveal instances only
 * register/unregister their element, so a grid of cards costs one observer,
 * not one per card. Elements are unobserved as soon as they appear.
 *
 * A reveal only "arms" (starts at opacity 0) when the element is below the
 * fold at mount time. Above-fold content — and search/filter results that
 * mount in view — render immediately with no fade, so typing in the shop
 * search never makes cards flicker through a transition.
 */
const callbacks = new Map<Element, () => void>();
let observer: IntersectionObserver | null = null;

const getObserver = (): IntersectionObserver | null => {
  if (typeof IntersectionObserver === 'undefined') return null;
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const callback = callbacks.get(entry.target);
          callbacks.delete(entry.target);
          observer?.unobserve(entry.target);
          callback?.();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );
  }
  return observer;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = getObserver();
    if (!io) return;

    const rect = element.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (inView) return;

    setArmed(true);
    const onIntersect = () => setVisible(true);
    callbacks.set(element, onIntersect);
    io.observe(element);

    return () => {
      callbacks.delete(element);
      io.unobserve(element);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(armed && 'reveal', armed && visible && 'is-visible', className)}
      style={armed && delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
