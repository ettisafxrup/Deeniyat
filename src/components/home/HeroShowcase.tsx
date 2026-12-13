import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import type { Attar } from '../../data/types';
import { cn } from '../../lib/cn';
import { formatBdt } from '../../lib/format';
import { prefetchRoute } from '../../lib/prefetch';

const AUTOPLAY_MS = 3500;
// After someone swipes or taps, wait a little longer before moving on by itself.
const RESUME_AFTER_MS = 8000;

type HeroShowcaseProps = {
  items: Attar[];
};

export function HeroShowcase({ items }: HeroShowcaseProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const railRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const [paused, setPaused] = useState(false);
  const [lastInteraction, setLastInteraction] = useState(0);

  const active = items[index];
  const total = items.length;

  const goTo = (next: number, nextDirection: 1 | -1 = 1, byUser = true) => {
    const wrapped = (next + total) % total;
    if (wrapped === index) return;
    if (byUser) setLastInteraction(Date.now());
    setDirection(nextDirection);
    setIndex(wrapped);
  };

  // Moves to the next attar by itself, like an advert. Stops while the mouse is over it,
  // while it has keyboard focus, and for people who prefer reduced motion.
  useEffect(() => {
    if (paused || total < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sinceUser = Date.now() - lastInteraction;
    const delay = sinceUser < RESUME_AFTER_MS ? RESUME_AFTER_MS - sinceUser + AUTOPLAY_MS : AUTOPLAY_MS;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setIndex((current) => (current + 1) % total);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [index, paused, total, lastInteraction]);

  useEffect(() => {
    const rail = railRef.current;
    const thumb = thumbRefs.current[index];
    if (!rail || !thumb) return;
    const target = thumb.offsetLeft - rail.clientWidth / 2 + thumb.clientWidth / 2;
    rail.scrollTo({
      left: Math.max(0, target),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }, [index]);

  const handlePointerDown = (event: PointerEvent<HTMLAnchorElement>) => {
    dragStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: PointerEvent<HTMLAnchorElement>) => {    const start = dragStart.current;
    dragStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const moved = Math.hypot(dx, dy) > 10;
    if (moved) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    }
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goTo(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }
  };

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (suppressClick.current) {
      event.preventDefault();
      suppressClick.current = false;
    }
  };

  if (!active) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured attars"
      className="relative mx-auto w-full min-w-0 max-w-[430px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={() => setLastInteraction(Date.now())}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          goTo(index + 1, 1);
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          goTo(index - 1, -1);
        }
      }}
    >
      <div className="group relative overflow-hidden border border-line bg-paper-2">
        <Link
          to={`/attar/${active.slug}`}
          onMouseEnter={() => prefetchRoute(`/attar/${active.slug}`)}
          onFocus={() => prefetchRoute(`/attar/${active.slug}`)}
          aria-label={`View ${active.name} attar`}
          className="relative block aspect-[4/5] touch-pan-y select-none focus-visible:outline-offset-[-3px]"
          draggable={false}
          onDragStart={(event) => event.preventDefault()}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStart.current = null;
          }}
          onClick={handleClick}
        >
          <div
            key={active.slug}
            className={cn(
              'absolute inset-0 bg-cover bg-center',
              direction === 1
                ? 'motion-safe:animate-hero-in-right'
                : 'motion-safe:animate-hero-in-left',
            )}
            style={{ backgroundImage: `url(${active.image.thumb ?? active.image.src})` }}
          >
            <img
              src={active.image.src}
              srcSet={active.image.srcSet}
              sizes="(min-width: 1024px) 430px, 90vw"
              width={active.image.width}
              height={active.image.height}
              alt={active.image.alt}
              loading="eager"
              draggable={false}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />

            <div className="absolute inset-x-0 top-0 flex items-start justify-end p-3.5">
              <span className="border border-line bg-paper/95 px-2.5 py-1 text-[11px] font-semibold text-forest">
                From {formatBdt(active.prices['3ml'])}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep via-forest-deep/70 to-transparent px-4 pb-4 pt-16 text-paper sm:px-5 sm:pb-5">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-brass-soft">
                {active.character}
              </p>
              <div className="mt-1.5 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-display text-[27px] leading-none">{active.name}</p>
                  <p lang="bn" className="mt-1 truncate text-[12px] text-paper/70">
                    {active.nameBn}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-brass-soft transition-transform group-hover:translate-x-0.5">
                  Click to view details <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => goTo(index - 1, -1)}
          aria-label="Previous attar"
          className="press-sm absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-paper/30 bg-forest-deep/45 text-paper backdrop-blur-sm hover:bg-forest-deep/75 focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1, 1)}
          aria-label="Next attar"
          className="press-sm absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-paper/30 bg-forest-deep/45 text-paper backdrop-blur-sm hover:bg-forest-deep/75 focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div
        ref={railRef}
        role="group"
        aria-label="Choose an attar to preview"
        className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth"
      >
        {items.map((attar, itemIndex) => {
          const selected = itemIndex === index;
          return (
            <button
              key={attar.slug}
              ref={(element) => {
                thumbRefs.current[itemIndex] = element;
              }}
              type="button"
              onClick={() => goTo(itemIndex, itemIndex >= index ? 1 : -1)}
              aria-label={`Preview ${attar.name}`}
              aria-pressed={selected}
              className={cn(
                'relative w-14 shrink-0 snap-start overflow-hidden border transition-[transform,scale,border-color,opacity] duration-200 active:scale-95',
                selected
                  ? 'border-brass opacity-100'
                  : 'border-line opacity-70 hover:-translate-y-0.5 hover:border-forest/40 hover:opacity-100',
              )}
            >
              <img
                src={attar.image.thumb ?? attar.image.src}
                alt=""
                width={160}
                height={200}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-x-0 bottom-0 h-0.5 bg-brass transition-opacity',
                  selected ? 'opacity-100' : 'opacity-0',
                )}
              />
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {`Attar ${index + 1} of ${total}: ${active.name}`}
      </p>

      <p className="mt-2 text-center text-[10px] tracking-wide text-ink-soft/65">
        Tap a bottle to preview · tap the photo to view details
      </p>
    </div>
  );
}
