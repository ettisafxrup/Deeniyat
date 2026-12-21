import { ScentProfile } from '../components/product/ScentProfile';
import { ArrowRight, Check, Gem, Gift, MapPin, MessageCircle, Plus, ShoppingBag, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/product/ProductCard';
import { Accordion } from '../components/ui/Accordion';
import { Container } from '../components/ui/Container';
import { OptionGroup } from '../components/ui/OptionGroup';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { ProductImage } from '../components/ui/ProductImage';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { Reveal } from '../components/ui/Reveal';
import { Seo } from '../components/ui/Seo';
import { useToast } from '../components/ui/Toast';
import {
  BOTTLE_LABELS,
  CUSTOM_ELITE_EXTRA,
  CUSTOM_PREMIUM_EXTRA,
  FAMILY_LABELS,
  SIZE_OPTIONS,
  SPRAY_EXTRA,
  SPRAY_TYPE_COPY,
  attars,
  combos,
  getAttar,
  getAttarPrice,
  getCompareAtPrice,
  getTopPrice,
  isLargeSizeKey,
} from '../data/catalog';
import { SITE } from '../data/site';
import type { Bottle, Size } from '../data/types';
import { useCart } from '../features/cart/CartContext';
import { useOrder } from '../features/order/OrderContext';
import { whatsappContactLink, whatsappProductLink } from '../features/order/message';
import { formatBdt } from '../lib/format';

export default function AttarDetail() {
  const { slug = '' } = useParams();
  const attar = getAttar(slug);
  const [size, setSize] = useState<Size | 'other'>('3ml');
  const [form, setForm] = useState<'roll-on' | 'spray'>('roll-on');
  const [sprayType, setSprayType] = useState<'spray' | 'perfume'>('spray');
  const [quantity, setQuantity] = useState(1);

  const { addLine, openCart } = useCart();
  const { openSingle } = useOrder();
  const { showToast } = useToast();

  const related = useMemo(() => {
    const others = attars.filter((item) => item.slug !== slug);
    return [...others]
      .sort(
        (a, b) =>
          Number(b.family === attar?.family) - Number(a.family === attar?.family),
      )
      .slice(0, 4);
  }, [slug, attar?.family]);

  if (!attar) {
    return (
      <Container className="py-24 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.5rem)] text-forest">Attar not found</h1>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-ink-soft">
          That attar may have been renamed or removed. Browse the full collection instead.
        </p>
        <Link to="/shop" className="btn btn-primary mt-6">
          See all attars <ArrowRight className="h-4 w-4" />
        </Link>
      </Container>
    );
  }

  const isOther = size === 'other';
  const chosenSize: Size = isOther ? '3ml' : size;
  // Perfume spray is only made from 15 ml up.
  const perfumeAllowed = !isOther && isLargeSizeKey(size);
  const bottle: Bottle = form === 'roll-on' ? 'roll-on' : perfumeAllowed ? sprayType : 'spray';
  const price = isOther ? null : getAttarPrice(attar, chosenSize, bottle);
  const canBuy = price !== null;
  const compareAt = isOther ? null : getCompareAtPrice(attar, chosenSize, bottle);
  const saving = compareAt !== null && price !== null ? (compareAt - price) * quantity : 0;
  const total = (price ?? 0) * quantity;
  const line = { kind: 'attar' as const, slug: attar.slug, size: chosenSize, bottle, quantity };
  const inCombos = combos.filter((combo) => combo.items.includes(attar.slug));
  const sizeSegments = [
    ...SIZE_OPTIONS.map((option) => ({ id: option.id as Size | 'other', label: option.id.replace('ml', '') })),
    { id: 'other' as const, label: 'Other' },
  ];
  const askLink = whatsappContactLink(
    isOther
      ? `আসসালামু আলাইকুম, আমি ${attar.name} অন্য পরিমাণে (ml) নিতে চাই।`
      : `আসসালামু আলাইকুম, আমি ${attar.name} ${chosenSize} নিতে চাই। দাম জানাবেন?`,
  );

  const handleAdd = () => {
    addLine(line);
    showToast(`${attar.name} added to cart`, {
      actionLabel: 'View cart',
      onAction: openCart,
    });
  };

  return (
    <>
      <Seo
        title={`${attar.name} attar`}
        description={`${attar.description} From ${formatBdt(attar.prices['3ml'])} for 3ml, up to 100ml. Roll-on, oil spray or perfume spray, delivered across Bangladesh.`}
        path={`/attar/${attar.slug}`}
        type="product"
        image={attar.image.src}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: `${attar.name} attar`,
          description: attar.description,
          image: `${SITE.url}${attar.image.src}`,
          brand: { '@type': 'Brand', name: 'Deeniyat' },
          category: 'Attar',
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'BDT',
            lowPrice: attar.prices['3ml'],
            highPrice: getTopPrice(attar),
            offerCount: 4,
            availability: 'https://schema.org/InStock',
            seller: { '@type': 'Organization', name: 'Deeniyat' },
          },
        }}
      />

      <Container className="py-8 pb-28 sm:py-10 lg:pb-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] text-ink-soft/70">
          <Link to="/" className="transition-colors hover:text-forest">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className="transition-colors hover:text-forest">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/shop?family=${attar.family}`}
            className="transition-colors hover:text-forest"
          >
            {FAMILY_LABELS[attar.family]}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-forest">
            {attar.name}
          </span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
          <Reveal className="lg:sticky lg:top-[92px]">
            <div className="relative overflow-hidden border border-line bg-white">
              <ProductImage
                image={attar.image}
                priority
                sizes="(min-width: 1024px) 52vw, 92vw"
                className="aspect-square"
                imgClassName="transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
              {attar.isElite ? (
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-[2px] border border-brass/60 bg-forest-deep/95 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brass-soft">
                  <Gem className="h-3 w-3" /> Elite
                </span>
              ) : attar.isPremium ? (
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-[2px] bg-paper/95 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brass-ink">
                  <Star className="h-3 w-3 fill-current" /> Premium
                </span>
              ) : null}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[
                ['Pure perfume oil', 'Alcohol-free roll-on'],
                ['3 ml – 100 ml', 'Roll-on or spray'],
                ['Free pickup', 'BUET & KUET'],
              ].map(([title, text]) => (
                <div key={title} className="border border-line bg-white px-3 py-2.5">
                  <p className="text-[11px] font-semibold text-forest">{title}</p>
                  <p className="mt-0.5 text-[10px] text-ink-soft/70">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div>
            <p className="eyebrow">
              {FAMILY_LABELS[attar.family]} · Intensity {attar.intensity}/3
            </p>
            <h1 className="mt-3 text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[0.98] text-forest">
              {attar.name}
            </h1>
            <p lang="bn" className="mt-2 text-[15px] text-brass-ink">
              {attar.nameBn}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <span className="uppercase tracking-[0.12em] text-olive">Intensity</span>
                <span className="flex items-end gap-0.5" aria-hidden="true">
                  {[1, 2, 3].map((level) => (
                    <span
                      key={level}
                      className={`w-1.5 rounded-full ${
                        level <= attar.intensity ? 'bg-brass' : 'bg-line'
                      }`}
                      style={{ height: `${4 + level * 2}px` }}
                    />
                  ))}
                </span>
                <span className="sr-only">{attar.intensity} out of 3</span>
              </span>
              <span className="text-line" aria-hidden="true">
                ·
              </span>
              <span>{attar.character}</span>
              <span className="text-line" aria-hidden="true">
                ·
              </span>
              <span>{FAMILY_LABELS[attar.family]} family</span>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">{attar.description}</p>

            {(attar.isElite || attar.slug === 'armani' || attar.slug === 'cool-water') && (
              <p className="mt-3 border-l-2 border-brass/60 pl-3 text-[11.5px] leading-relaxed text-ink-soft/80">
                Inspired scent profile only. Deeniyat is independent and not affiliated with any
                designer fragrance house.
              </p>
            )}

            <ScentProfile attar={attar} />

            <div className="mt-6 rounded-[4px] border border-line bg-white p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-olive">Your selection</p>
                  <p
                    aria-live="polite"
                    aria-atomic="true"
                    className="mt-1 font-display text-[36px] leading-none text-forest"
                  >
                    {canBuy ? formatBdt(total) : 'Ask us'}
                    {compareAt !== null && (
                      <s className="ml-2 align-middle font-sans text-[16px] text-ink-soft/55">
                        <span className="sr-only">Regular price </span>
                        {formatBdt(compareAt * quantity)}
                      </s>
                    )}
                  </p>
                  {saving > 0 && (
                    <p className="mt-2 inline-flex rounded-full bg-brass/20 px-2.5 py-1 text-[11px] font-semibold text-brass-ink">
                      Saves ৳{saving.toLocaleString('en-US')}
                    </p>
                  )}
                  <p className="mt-1 text-[11px] text-ink-soft/80">
                    {canBuy
                      ? `${chosenSize} · ${BOTTLE_LABELS[bottle]} · ${formatBdt(price)} each`
                      : isOther
                        ? 'Any other quantity, on WhatsApp'
                        : `${chosenSize} price on WhatsApp`}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-forest">
                  <Check className="h-3 w-3" /> In stock
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <SegmentedControl
                  label="Size (ml)"
                  segments={sizeSegments}
                  value={size}
                  onChange={setSize}
                />

                {!isOther && (
                  <>
                    <SegmentedControl
                      label="Bottle"
                      segments={[
                        { id: 'roll-on' as const, label: 'Roll-on' },
                        { id: 'spray' as const, label: 'Spray' },
                      ]}
                      value={form}
                      onChange={setForm}
                    />
                    {form === 'roll-on' && (
                      <p className="-mt-2 text-[11px] text-ink-soft/75">
                        Roll-on is pure perfume oil — the default and our classic.
                      </p>
                    )}
                    {form === 'spray' && (
                      <OptionGroup
                        label="Spray type"
                        options={[
                          { id: 'spray' as const, ...SPRAY_TYPE_COPY.spray },
                          {
                            id: 'perfume' as const,
                            label: SPRAY_TYPE_COPY.perfume.label,
                            hint: perfumeAllowed
                              ? SPRAY_TYPE_COPY.perfume.hint
                              : 'Made from 15 ml up. Contains alcohol.',
                            disabled: !perfumeAllowed,
                          },
                        ]}
                        value={bottle === 'perfume' ? 'perfume' : 'spray'}
                        onChange={setSprayType}
                      />
                    )}
                  </>
                )}

                {canBuy && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-olive">
                      Quantity
                    </span>
                    <QuantityStepper value={quantity} onChange={setQuantity} />
                  </div>
                )}
              </div>

              {canBuy ? (
                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openSingle(line)}
                    className="btn btn-primary flex-1"
                  >
                    <ShoppingBag className="h-4 w-4" /> Buy now · {formatBdt(total)}
                  </button>
                  <button type="button" onClick={handleAdd} className="btn btn-secondary">
                    Add to cart
                  </button>
                </div>
              ) : (
                <div className="mt-5 rounded-[4px] border border-brass/50 bg-paper-2/60 p-4 text-center">
                  <p className="text-[13px] text-ink-soft">
                    {isOther
                      ? 'Need a different amount? Tell us how many ml and we will give you a price.'
                      : `We make ${attar.name} in ${chosenSize} on request. Message us for the price.`}
                  </p>
                  <p lang="bn" className="mt-1 text-[12px] text-ink-soft/80">
                    হোয়াটসঅ্যাপে মেসেজ দিন: {SITE.whatsapp.display}
                  </p>
                  <a href={askLink} target="_blank" rel="noreferrer" className="btn btn-primary mt-3 w-full">
                    <MessageCircle className="h-4 w-4" /> WhatsApp {SITE.whatsapp.display}
                  </a>
                </div>
              )}
              <p className="mt-3 flex items-start justify-center gap-1.5 text-center text-[11px] leading-relaxed text-ink-soft/65">
                <MapPin className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                <span>
                  Delivery {formatBdt(60)} in Dhaka, {formatBdt(120)} outside · free pickup at BUET
                  &amp; KUET
                </span>
              </p>
              <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[11px] text-ink-soft/65">
                <Check className="h-3 w-3" /> No account needed. We confirm on WhatsApp.
              </p>
            </div>

            <div className="mt-5 grid gap-2 text-[12px] text-ink-soft sm:grid-cols-2">
              <a
                href={whatsappProductLink(attar.name)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-line bg-white px-3.5 py-3 transition-colors hover:border-forest hover:text-forest"
              >
                <MessageCircle className="h-4 w-4 text-brass-ink" /> Ask about this scent
              </a>
              <Link
                to="/delivery"
                className="flex items-center gap-2 border border-line bg-white px-3.5 py-3 transition-colors hover:border-forest hover:text-forest"
              >
                <Gift className="h-4 w-4 text-brass-ink" /> Delivery & returns
              </Link>
            </div>

            {inCombos.length > 0 && (
              <div className="mt-5 border border-brass/40 bg-paper-2/50 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-ink">
                  Also inside these gift sets
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {inCombos.map((combo) => (
                    <Link
                      key={combo.slug}
                      to="/combos"
                      className="inline-flex items-center gap-1.5 border border-line bg-white px-3 py-1.5 text-[11px] font-medium text-forest transition-colors hover:border-forest"
                    >
                      {combo.name} · {formatBdt(combo.price)}
                    </Link>
                  ))}
                  {attar.isPremium && (
                    <Link
                      to="/combos#custom"
                      className="inline-flex items-center gap-1.5 border border-line bg-white px-3 py-1.5 text-[11px] font-medium text-forest transition-colors hover:border-forest"
                    >
                      In a custom set · +{formatBdt(attar.isElite ? CUSTOM_ELITE_EXTRA : CUSTOM_PREMIUM_EXTRA)}
                    </Link>
                  )}
                </div>
              </div>
            )}

            <div className="mt-6">
              <Accordion
                items={[
                  {
                    value: 'profile',
                    title: 'Fragrance profile',
                    content: (
                      <div className="space-y-2">
                        <p>
                          {FAMILY_LABELS[attar.family]} family · {attar.character}. Intensity{' '}
                          {attar.intensity}/3.
                        </p>
                        <p>
                          Attar oils sit close to the skin. Longevity varies with the scent, skin
                          and weather; stronger ouds and musks tend to last longer than fresh
                          aquatics.
                        </p>
                      </div>
                    ),
                  },
                  {
                    value: 'size',
                    title: 'Size and bottle',
                    content: (
                      <p>
                        3ml is a good way to try a scent; 6ml lasts longer, and 15, 30, 50 and
                        100 ml are there for regular use. Roll-on (pure perfume oil) is the
                        default. Spray comes as oil — better projection and durability — or as
                        perfume — finer droplets, contains alcohol, from 15 ml. In 3 and 6 ml a
                        spray adds {formatBdt(SPRAY_EXTRA)}. For any other amount, message us on
                        WhatsApp.
                      </p>
                    ),
                  },
                  {
                    value: 'delivery',
                    title: 'Delivery and payment',
                    content: (
                      <p>
                        Cash on delivery or bKash. Delivery is {formatBdt(60)} inside Dhaka and{' '}
                        {formatBdt(120)} outside Dhaka, with free pickup at BUET and KUET. We aim
                        for 3 days inside Dhaka and 5 days outside.
                      </p>
                    ),
                  },
                  {
                    value: 'disclaimer',
                    title: 'About the name',
                    content: (
                      <p>
                        Some product names describe a familiar scent profile. Deeniyat is an
                        independent Bangladeshi attar brand and is not affiliated with, endorsed by
                        or connected to any designer fragrance house.
                      </p>
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </div>

        <section className="mt-16 border-t border-line pt-10">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] text-forest">You may also like</h2>
              <Link to="/shop" className="link-arrow hidden sm:inline-flex">
                All attars <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {related.map((item, index) => (
              <Reveal key={item.slug} className="h-full" delay={(index % 4) * 70}>
                <ProductCard attar={item} />
              </Reveal>
            ))}
          </div>
        </section>
      </Container>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-2.5">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-forest">{attar.name}</p>
            <p className="truncate text-[11px] text-ink-soft">
              {canBuy
                ? `${formatBdt(total)}${saving > 0 ? ` (saves ৳${saving})` : ''} · ${chosenSize} ${BOTTLE_LABELS[bottle]}`
                : 'Price on WhatsApp'}
            </p>
          </div>
          {canBuy ? (
            <>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${attar.name} to cart`}
            className="press-sm flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-line bg-white text-forest hover:border-forest hover:bg-forest hover:text-paper"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => openSingle(line)} className="btn btn-primary">
            Buy now <ArrowRight className="h-4 w-4" />
          </button>
            </>
          ) : (
            <a href={askLink} target="_blank" rel="noreferrer" className="btn btn-primary">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          )}
        </div>
      </div>
    </>
  );
}
