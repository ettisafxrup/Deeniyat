/*
 * Warms the lazy route chunks on intent (hover/focus) so navigation feels
 * instant. Dynamic imports resolve to the same chunks the router lazy-loads,
 * and repeat calls are free once a module has loaded.
 */
const prefetchers: Record<string, () => Promise<unknown>> = {
  '/shop': () => import('../pages/Shop'),
  '/combos': () => import('../pages/Combos'),
  '/story': () => import('../pages/Story'),
  '/delivery': () => import('../pages/Delivery'),
  '/faq': () => import('../pages/Faq'),
  '/contact': () => import('../pages/Contact'),
  '/attar': () => import('../pages/AttarDetail'),
};

export function prefetchRoute(path: string) {
  const key = path.startsWith('/attar/') ? '/attar' : path;
  prefetchers[key]?.().catch(() => undefined);
}
