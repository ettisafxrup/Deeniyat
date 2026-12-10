import { useEffect, useRef } from 'react';

type TypewriterProps = {
  words: string[];
};

const TYPE_MS = 68;
const DELETE_MS = 34;
const HOLD_MS = 1600;
const GAP_MS = 260;
const START_MS = 700;

/*
 * Types, holds, deletes, then moves to the next word. The effect mutates the
 * span's textContent directly — no React re-renders per keystroke — pauses
 * while the tab is hidden, and renders a static first word (no caret loop)
 * when the user prefers reduced motion.
 */
export function Typewriter({ words }: TypewriterProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const wordsKey = words.join('');

  useEffect(() => {
    const node = spanRef.current;
    if (!node || words.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let wordIndex = 0;
    let charIndex = words[0].length;
    let deleting = false;
    let timer = 0;
    let stopped = false;

    const schedule = (ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(step, ms);
    };

    const step = () => {
      if (stopped || document.hidden) return;
      const word = words[wordIndex];

      if (deleting) {
        charIndex -= 1;
        node.textContent = word.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          schedule(GAP_MS);
          return;
        }
        schedule(DELETE_MS);
        return;
      }

      charIndex += 1;
      node.textContent = word.slice(0, charIndex);
      if (charIndex >= word.length) {
        deleting = true;
        schedule(HOLD_MS);
        return;
      }
      schedule(TYPE_MS);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.clearTimeout(timer);
      } else if (!stopped) {
        // Resume from the current phase without advancing a character.
        schedule(deleting ? HOLD_MS / 4 : TYPE_MS);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    schedule(START_MS);

    return () => {
      stopped = true;
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
    // wordsKey keeps the identity stable when parents pass a fresh array.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordsKey]);

  return (
    <span aria-hidden="true">
      <span ref={spanRef} className="font-display font-medium text-brass-ink">
        {words[0] ?? ''}
      </span>
      <span className="type-caret" />
    </span>
  );
}
