import { Check, Gem, Gift, Lightbulb, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CUSTOM_BASE_PRICE,
  CUSTOM_ELITE_EXTRA,
  CUSTOM_MAX_ELITE,
  CUSTOM_PREMIUM_EXTRA,
  CUSTOM_SLOTS,
  attars,
  getAttar,
  getCombo,
  getCustomBreakdown,
  getCustomGift,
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

  const breakdown = getCustomBreakdown(picks);
  const price = breakdown.total;
  const eliteFull = breakdown.eliteCount >= CUSTOM_MAX_ELITE;
  const premiumPackage = getCombo('premium');
  const elitePackage = getCombo('elite');

  // Point people to a ready-made box when it is the better deal for what they are building.
  const tip =
    breakdown.eliteCount >= CUSTOM_MAX_ELITE && elitePackage
      ? { text: `Want all five Elite attars? The Elite Package has them for ${formatBdt(elitePackage.price)} with a free premium tasbih.`, to: '/combos#elite' }
      : breakdown.premiumCount + breakdown.eliteCount >= 4 && premiumPackage && premiumPackage.price < price
        ? { text: `Mostly premium? The Premium Package gives you five premium attars for ${formatBdt(premiumPackage.price)}.`, to: '/combos#premium' }
        : null;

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
            <dl className="mt-3 space-y-1 text-[12px] text-paper/70">
              <div className="flex justify-between gap-3">
                <dt>Base price (any 5 attars)</dt>
                <dd>{formatBdt(breakdown.base)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>
                  ★ Premium × {breakdown.premiumCount}{' '}
                  <span className="text-paper/45">(+{formatBdt(CUSTOM_PREMIUM_EXTRA)} each)</span>
                </dt>
                <dd>+{formatBdt(breakdown.premiumExtra)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>
                  ♦ Elite × {breakdown.eliteCount}{' '}
                  <span className="text-paper/45">(+{formatBdt(CUSTOM_ELITE_EXTRA)} each, max {CUSTOM_MAX_ELITE})</span>
                </dt>
                <dd>+{formatBdt(breakdown.eliteExtra)}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[12px] text-paper/70">
            <Gift className="h-4 w-4 text-brass-soft" /> {getCustomGift()}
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
                      // Once two Elite attars are in the set, other slots can't take a third.
                      const eliteLimit =
                        Boolean(attar.isElite) && eliteFull && !getAttar(picks[index])?.isElite;
                      return (
                        <option key={attar.slug} value={attar.slug} disabled={takenElsewhere || eliteLimit}>
                          {attar.name} — {attar.nameBn}
                          {attar.isElite
                            ? ` ♦ Elite +৳${CUSTOM_ELITE_EXTRA}${eliteLimit ? ' (max 2)' : ''}`
                            : attar.isPremium
                              ? ` ★ +৳${CUSTOM_PREMIUM_EXTRA}`
                              : ''}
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
            Start from {formatBdt(CUSTOM_BASE_PRICE)} for any five attars. Each ★ Premium pick adds{' '}
            {formatBdt(CUSTOM_PREMIUM_EXTRA)}.
          </p>
          <p className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-soft/70">
            <Gem className="mt-0.5 h-3 w-3 shrink-0 text-forest" />
            Each ♦ Elite pick adds {formatBdt(CUSTOM_ELITE_EXTRA)}. You can add up to {CUSTOM_MAX_ELITE} Elite
            attars to a custom set.
          </p>
          <p lang="bn" className="mt-1.5 text-[11px] leading-relaxed text-ink-soft/70">
            যেকোনো ৫টি আতর ৳{CUSTOM_BASE_PRICE} থেকে শুরু। প্রতিটি প্রিমিয়াম আতরে +৳{CUSTOM_PREMIUM_EXTRA}, প্রতিটি
            এলিট আতরে +৳{CUSTOM_ELITE_EXTRA} (সর্বোচ্চ {CUSTOM_MAX_ELITE}টি এলিট)।
          </p>

          {tip && (
            <Link
              to={tip.to}
              className="mt-3 flex items-start gap-2 rounded-[2px] border border-brass/50 bg-paper-2/60 px-3 py-2.5 text-[12px] leading-relaxed text-forest hover:border-forest"
            >
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-ink" />
              <span>{tip.text}</span>
            </Link>
          )}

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
