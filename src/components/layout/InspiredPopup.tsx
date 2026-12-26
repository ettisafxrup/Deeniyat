import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { INSPIRED_ITEMS, INSPIRED_REQUEST_COPY, inspiredImage } from '../../data/inspired';
import { getAttar } from '../../data/catalog';
import { SITE } from '../../data/site';
import { whatsappContactLink } from '../../features/order/message';
import { FacebookIcon } from '../ui/SocialIcons';

const SEEN_KEY = 'deeniyat.inspired-popup.v1';
const DELAY_MS = 2500;
// Never interrupt someone who is on these pages.
const QUIET_PATHS = ['/inspired', '/checkout', '/order'];

const alreadySeen = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Storage can be blocked; the pop-up then shows once per page load, which is fine.
  }
};

/** A once-per-visit announcement for the Inspired Perfume range. */
export function InspiredPopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const quiet = QUIET_PATHS.some((path) => pathname.startsWith(path));

  useEffect(() => {
    if (quiet || alreadySeen()) return;
    const timer = window.setTimeout(() => {
      markSeen();
      setOpen(true);
    }, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [quiet]);

  // Moving to a quiet page (e.g. checkout) hides it.
  return (
    <Dialog.Root open={open && !quiet} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-forest-deep/55 backdrop-blur-[2px] data-[state=open]:animate-[popup-fade_200ms_ease-out]" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[91] max-h-[92vh] w-[calc(100%-2rem)] max-w-[540px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-paper shadow-[var(--shadow-drawer)] data-[state=open]:animate-[popup-fade_260ms_ease-out]"
          aria-describedby="inspired-popup-text"
        >
          <Dialog.Close
            className="absolute right-3 top-3 z-[2] flex h-9 w-9 items-center justify-center rounded-full bg-paper/90 text-forest shadow-sm hover:bg-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </Dialog.Close>

          <div>
            <div className="grid grid-cols-3 gap-0.5 bg-line">
              {INSPIRED_ITEMS.map((item) => {
                const image = inspiredImage(item);
                return (
                  <img
                    key={item.slug}
                    src={image.small}
                    alt=""
                    width={480}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.focus }}
                    className="aspect-[4/5] h-full w-full object-cover"
                  />
                );
              })}
            </div>

            <div className="flex flex-col p-6 sm:p-7">
              <p className="eyebrow">New · Inspired perfume</p>
              <Dialog.Title className="mt-2 font-display text-[clamp(1.7rem,3.4vw,2.2rem)] leading-[1.05] text-forest">
                Designer-inspired scents, now at Deeniyat.
              </Dialog.Title>
              <ul className="mt-3 space-y-1 text-[13.5px] text-ink">
                {INSPIRED_ITEMS.map((item) => (
                  <li key={item.slug} className="flex items-baseline gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 translate-y-[-1px] rounded-full bg-brass" aria-hidden="true" />
                    {getAttar(item.slug)?.name ?? item.slug}
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-line-soft pt-4">
                <p className="text-[14px] font-semibold text-forest">{INSPIRED_REQUEST_COPY.title}</p>
                <p id="inspired-popup-text" className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                  {INSPIRED_REQUEST_COPY.text}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <Link to="/inspired" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                  Explore inspired perfume <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={whatsappContactLink(INSPIRED_REQUEST_COPY.whatsappMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary px-2"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                  <a href={SITE.facebook} target="_blank" rel="noreferrer" className="btn btn-secondary px-2">
                    <FacebookIcon /> Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
