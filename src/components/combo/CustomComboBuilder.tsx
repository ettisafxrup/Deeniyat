import { Check, Gem, Gift, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import {
  CUSTOM_BASE_PRICE,
  CUSTOM_PREMIUM_PRICE,
  CUSTOM_SLOTS,
  ELITE_MIN_PICKS,
  ELITE_PRICE,
  attars,
  countElitePicks,
  countPremiumPicks,
  getAttar,
  getCustomGift,
  getCustomPrice,
  getCustomTier,
} from '../../data/catalog';
import { useCart } from '../../features/cart/CartContext';
import { useOrder } from '../../features/order/OrderContext';
import { formatBdt } from '../../lib/format';
import { useToast } from '../ui/Toast';

const DEFAULT_PICKS = ['salma', 'armani', 'green-irani-bakhoor', 'jannatul-firdaus', 'chocolate-musk'];

export function CustomComboBuilder() {
  const [picks, setPicks] = useState<string[]>(DEFAULT_PICKS);
  const { addLine, openCart } = useCart();
  const { openSingle } = useOrder();
  const { showToast } = useToast();

  const price = getCustomPrice(picks);
  const premiumCount = countPremiumPicks(picks);
  const eliteCount = countElitePicks(picks);
  const tier = getCustomTier(picks);
  const tierLabel = tier === 'elite' ? 'Elite tier' : tier === 'premium' ? 'Premium tier' : 'Regular tier';

  const setPick = (index: number, slug: string) => {
    setPicks((current) => current.map((pick, pickIndex) => (pickIndex === index ? slug : pick)));
  };

  const line = { kind: 'custom' as const, picks, quantity: 1 };

  const handleAdd = () => {
    addLine(line);
    showToast('Custom set added to cart', {
      actionLabel: 'View cart',
      onAction: openCart,
    });
  };

  return (
    <section
      id="custom"
      className="scroll-mt-28 overflow-hidden rounded-[4px] border border-line bg-white"
    >
      <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
        <div className="bg-forest-deep p-6 text-paper sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-soft">
            Build your own
          </p>
          <h3 className="mt-2 text-[clamp(2rem,3.5vw,3rem)] leading-[1.02]">
            Five attars.
            <br />
            Your combination.
          </h3>
          <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-paper/65">
            Start with our Regular set or change any pick. The price updates automatically.
          </p>

          <div className="mt-6 rounded-[2px] border border-paper/20 bg-paper/5 p-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-paper/50">Your set</p>
            <p className="mt-1 font-display text-[38px] leading-none text-brass-soft">
              {formatBdt(price)}
            </p>
            <p className="mt-2 text-[12px] text-paper/60">
              {tierLabel} · {premiumCount} premium pick{premiumCount === 1 ? '' : 's'}
              {eliteCount > 0 && ` · ${eliteCount} Elite`}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-paper/55">
              {formatBdt(CUSTOM_BASE_PRICE)} for 3 or fewer premium picks.{' '}
              {formatBdt(CUSTOM_PREMIUM_PRICE)} for 4 or 5.{' '}
              {formatBdt(ELITE_PRICE)} (Elite Package) for {ELITE_MIN_PICKS} or more Elite picks.
            </p>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[12px] text-paper/70">
            <Gift className="h-4 w-4 text-brass-soft" /> {getCustomGift(picks)}
          </div>
        </div>

        <div className="p-5 sm:p-8">
          <div className="space-y-2.5">
            {Array.from({ length: CUSTOM_SLOTS }, (_, index) => {
              const selected = getAttar(picks[index]);
              return (
                <div key={index} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper-2 text-[11px] font-semibold text-forest">
                    {index + 1}
                  </span>
                  {selected && (
                    <img
                      src={selected.image.src}
                      alt=""
                      width={36}
                      height={36}
                      className="hidden h-9 w-9 shrink-0 rounded-[2px] object-cover sm:block"
                    />
                  )}
                  <select
                    value={picks[index]}
                    onChange={(event) => setPick(index, event.target.value)}
                    aria-label={`Attar ${index + 1}`}
                    className="field min-h-11 flex-1 cursor-pointer py-2.5 text-[13px]"
                  >
                    {attars.map((attar) => {
                      const takenElsewhere =
                        picks.includes(attar.slug) && attar.slug !== picks[index];
                      return (
                        <option key={attar.slug} value={attar.slug} disabled={takenElsewhere}>
                          {attar.name} — {attar.nameBn}
                          {attar.isElite ? ' ♦ Elite' : attar.isPremium ? ' ★' : ''}
                        </option>
                      );
                    })}
                  </select>
                </div>
              );
            })}
          </div>

          <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-soft/70">
            <Star className="mt-0.5 h-3 w-3 shrink-0 fill-brass text-brass" />
            ★ marks premium attars. More than 3 premium picks moves the set to the ৳{CUSTOM_PREMIUM_PRICE}{' '}
            tier.
          </p>
          <p className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-soft/70">
            <Gem className="mt-0.5 h-3 w-3 shrink-0 text-forest" />
            ♦ marks Elite attars (they count as premium too). Pick {ELITE_MIN_PICKS} or more and your set
            becomes an Elite Package at ৳{ELITE_PRICE}, with a free premium tasbih.
          </p>

          <div className="mt-5 flex items-center gap-2">
            <button type="button" onClick={() => openSingle(line)} className="btn btn-primary flex-1">
              <ShoppingBag className="h-4 w-4" /> Buy this set
            </button>
            <button type="button" onClick={handleAdd} className="btn btn-secondary">
              Add to cart
            </button>
          </div>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ink-soft/60">
            <Check className="h-3 w-3" /> No account needed. We confirm on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
