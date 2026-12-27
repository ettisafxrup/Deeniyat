import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Check, Copy, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { INSPIRED_GROUP, INSPIRED_ITEMS, INSPIRED_REQUEST_COPY } from '../../data/inspired';
import { PROMOS } from '../../data/promos';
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

const activePromo = () => PROMOS.find((promo) => Date.now() <= new Date(promo.until).getTime());

const untilLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'Asia/Dhaka' });

/** A once-per-visit announcement for the Inspired Perfume range. */
export function InspiredPopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const quiet = QUIET_PATHS.some((path) => pathname.startsWith(path));
  const promo = activePromo();

  useEffect(() => {
    if (quiet || alreadySeen()) return;
    const timer = window.setTimeout(() => {
      markSeen();
      setOpen(true);
    }, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [quiet]);

  const copyCode = async () => {
    if (!promo) return;
    try {
      await navigator.clipboard.writeText(promo.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // The code is on screen if the clipboard is blocked.
    }
  };

  // Moving to a quiet page (e.g. checkout) hides it.
  return (
    <Dialog.Root open={open && !quiet} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-[#050f0a]/70 backdrop-blur-[3px] data-[state=open]:animate-[popup-fade_300ms_ease-out]" />
        <Dialog.Content
          aria-describedby="inspired-popup-text"
          // The content fills the screen so the panel can be centred without transforms;
          // a click on the empty space around the panel closes it.
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
          className="fixed inset-0 z-[91] flex items-center justify-center overflow-y-auto p-4 outline-none"
        >
          <div className="relative w-full max-w-[520px] animate-[popup-rise_520ms_cubic-bezier(0.2,0.8,0.2,1)] overflow-hidden rounded-[6px] border border-brass/45 bg-[#0d1f17] text-paper shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] motion-reduce:animate-none">
            {/* thin inner gold frame */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-[6px] z-[3] rounded-[3px] border border-brass/20" />

            <Dialog.Close
              className="absolute right-3.5 top-3.5 z-[4] flex h-9 w-9 items-center justify-center rounded-full border border-paper/25 bg-black/35 text-paper backdrop-blur-sm transition-colors hover:bg-black/55"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </Dialog.Close>

            <div className="relative overflow-hidden">
              <img
                src={INSPIRED_GROUP.src}
                srcSet={INSPIRED_GROUP.srcSet}
                sizes="520px"
                width={INSPIRED_GROUP.width}
                height={INSPIRED_GROUP.height}
                alt=""
                decoding="async"
                className="h-auto w-full animate-[popup-zoom_9s_ease-out_both] motion-reduce:animate-none"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#0d1f17]" />
              <span className="absolute left-5 top-5 z-[2] rounded-full border border-brass/60 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e6c98f] backdrop-blur-sm">
                New collection
              </span>
            </div>

            <div className="relative -mt-14 px-6 pb-6 sm:px-8 sm:pb-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d8b878]">Inspired perfume</p>
              <Dialog.Title className="mt-2 font-display text-[clamp(1.9rem,6vw,2.5rem)] leading-[1.02] text-paper">
                Designer scents,
                <br />
                <span className="italic text-[#e6c98f]">Deeniyat crafted.</span>
              </Dialog.Title>

              <div aria-hidden="true" className="mt-4 flex items-center gap-3 text-brass/70">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-brass/60" />
                <span className="text-[11px]">✦</span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-brass/60" />
              </div>

              <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
                {INSPIRED_ITEMS.map((item) => (
                  <li
                    key={item.image}
                    className="rounded-full border border-paper/15 bg-paper/[0.04] px-2.5 py-1 text-[11.5px] text-paper/85"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>

              {promo && (
                <div className="mt-5 flex items-center justify-between gap-3 rounded-[4px] border border-dashed border-brass/60 bg-brass/10 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#d8b878]">
                      {promo.percent}% off · till {untilLabel(promo.until)}
                    </p>
                    <p className="mt-0.5 font-mono text-[17px] font-semibold tracking-[0.12em] text-paper">{promo.code}</p>
                  </div>
                  <button
                    type="button"
                    onClick={copyCode}
                    className="flex shrink-0 items-center gap-1.5 rounded-full border border-brass/60 px-3 py-1.5 text-[12px] font-semibold text-[#e6c98f] transition-colors hover:bg-brass/20"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy code'}
                  </button>
                </div>
              )}

              <p id="inspired-popup-text" className="mt-5 text-center text-[13px] leading-relaxed text-paper/70">
                <span className="font-semibold text-paper/90">{INSPIRED_REQUEST_COPY.title}</span>{' '}
                Message us with the perfume name and we will prepare an inspired version for you.
              </p>

              <Link
                to="/inspired"
                onClick={() => setOpen(false)}
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-[3px] bg-gradient-to-r from-[#b8904f] via-[#e2c286] to-[#b8904f] text-[14px] font-semibold text-[#0b2419] shadow-[0_8px_24px_-10px_rgba(226,194,134,0.7)] transition-[filter] hover:brightness-110"
              >
                Explore the collection <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={whatsappContactLink(INSPIRED_REQUEST_COPY.whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-[3px] border border-paper/20 text-[13px] font-semibold text-paper/90 transition-colors hover:border-paper/40 hover:bg-paper/5"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-[3px] border border-paper/20 text-[13px] font-semibold text-paper/90 transition-colors hover:border-paper/40 hover:bg-paper/5"
                >
                  <FacebookIcon /> Facebook
                </a>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mx-auto mt-3 block text-[11.5px] text-paper/45 underline-offset-2 hover:text-paper/70 hover:underline"
              >
                Maybe later
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
