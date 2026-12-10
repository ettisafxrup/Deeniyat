import { useEffect } from 'react';

/*
 * Fades out the inline splash screen in index.html (#site-loader) once the
 * app has mounted. The splash itself is plain HTML/CSS so it paints before
 * any JavaScript loads; this component only adds the exit class and removes
 * the node. Display time is capped (~0.95s from navigation start, immediately
 * under reduced-motion) so the real content underneath never waits on it
 * longer than necessary. If React never runs, the CSS failsafe in index.html
 * fades the splash out on its own.
 */
export function SiteLoader() {
  useEffect(() => {
    const loader = document.getElementById('site-loader');
    if (!loader) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elapsed = performance.now();
    const wait = reduced ? 0 : Math.min(950, Math.max(60, 950 - elapsed));

    const hideTimer = window.setTimeout(() => {
      loader.classList.add('is-done');
      window.setTimeout(() => loader.remove(), 600);
    }, wait);

    return () => window.clearTimeout(hideTimer);
  }, []);

  return null;
}
