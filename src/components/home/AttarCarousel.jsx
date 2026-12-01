import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { atorsData, fromPrice } from '../../data/ators';

const AUTOPLAY_MS = 4500;
const DRAG_THRESHOLD = 6; // px before a mouse press counts as a drag, not a click
const SWIPE_DISTANCE = 40; // px of mouse drag needed to change slide
const COUNT = atorsData.length;

/*
  A swipeable showcase of every attar inside the mihrab arch.
  - Touch: swipe left/right (native scrolling with snap)
  - Mouse: drag, or use the arrow buttons / dots / keyboard arrows
  - Auto-advances, and pauses while someone is hovering, touching or focusing it
  - Tapping a slide opens that attar's detail page
*/
export default function AttarCarousel() {
  const trackRef = useRef(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: false });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);

  const goTo = useCallback((index, { instant = false } = {}) => {
    const el = trackRef.current;
    if (!el) return;
    const target = ((index % COUNT) + COUNT) % COUNT;
    el.scrollTo({ left: target * el.clientWidth, behavior: instant ? 'auto' : 'smooth' });
  }, []);

  // Keep the dots in step with wherever the track has been scrolled to
  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  // Auto-advance; the timer restarts after every manual move
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduceMotion) return undefined;
    const id = setTimeout(() => {
      const next = active + 1;
      goTo(next, { instant: next >= COUNT }); // jump straight back to the first after the last
    }, AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [active, paused, goTo]);

  // Resizing changes the slide width, so re-align to the current slide
  useEffect(() => {
    const onResize = () => goTo(active, { instant: true });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active, goTo]);

  /* ----- mouse drag (touch uses native scrolling) ----- */
  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    drag.current = { down: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
  };

  const handlePointerMove = (e) => {
    const d = drag.current;
    if (!d.down) return;
    const el = trackRef.current;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      d.moved = true;
      el.style.scrollSnapType = 'none'; // free movement while dragging
      setDragging(true);
    }
    if (d.moved) el.scrollLeft = d.startLeft - dx;
  };

  const endDrag = (e) => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    const el = trackRef.current;
    if (!d.moved) return;
    const dx = e.clientX - d.startX;
    const startIndex = Math.round(d.startLeft / el.clientWidth);
    const target = dx < -SWIPE_DISTANCE ? startIndex + 1 : dx > SWIPE_DISTANCE ? startIndex - 1 : startIndex;
    el.style.scrollSnapType = '';
    setDragging(false);
    goTo(Math.min(COUNT - 1, Math.max(0, target)));
  };

  // A drag must not count as a click on the slide's link
  const guardClick = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      drag.current.moved = false;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(Math.min(active + 1, COUNT - 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(Math.max(active - 1, 0));
    }
  };

  return (
    <div
      className="relative mx-auto w-full max-w-sm"
      role="region"
      aria-roledescription="carousel"
      aria-label="Our attars"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onKeyDown={handleKeyDown}
    >
      <div className="absolute -inset-3 arch-frame border border-brand-accent/50 pointer-events-none" aria-hidden="true" />

      <div className="relative arch-frame overflow-hidden aspect-[4/5] bg-brand-primary shadow-2xl">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
          className={`flex h-full overflow-x-auto snap-x snap-mandatory overscroll-x-contain select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            dragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {atorsData.map((ator, i) => (
            <Link
              key={ator.id}
              to={`/attar/${ator.id}`}
              draggable={false}
              onClick={guardClick}
              aria-label={`${ator.name} — view details (${i + 1} of ${COUNT})`}
              className="relative block h-full basis-full shrink-0 snap-center"
            >
              <img
                src={ator.image}
                alt=""
                draggable={false}
                loading={i < 2 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep via-brand-deep/70 to-transparent pt-20 pb-5 px-4 text-center">
                <p className="font-serif text-3xl text-brand-accent-soft leading-tight">{ator.name}</p>
                <p className="text-xs text-white/80 mt-1">From {fromPrice(ator)} BDT</p>
                <span className="mt-3 inline-flex items-center gap-1.5 bg-brand-accent text-brand-deep text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full">
                  View details <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="relative mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => goTo(Math.max(active - 1, 0))}
          disabled={active === 0}
          aria-label="Previous attar"
          className="w-9 h-9 rounded-full border border-brand-accent/60 text-brand-accent-soft flex items-center justify-center hover:bg-brand-accent hover:text-brand-deep transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-brand-accent-soft"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose attar">
          {atorsData.map((ator, i) => (
            <button
              key={ator.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show ${ator.name}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === active ? 'w-6 bg-brand-accent' : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(Math.min(active + 1, COUNT - 1))}
          disabled={active === COUNT - 1}
          aria-label="Next attar"
          className="w-9 h-9 rounded-full border border-brand-accent/60 text-brand-accent-soft flex items-center justify-center hover:bg-brand-accent hover:text-brand-deep transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-brand-accent-soft"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
