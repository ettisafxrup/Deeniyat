import { ArrowRight, Check, Gift, MessageCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ComboCard } from '../components/combo/ComboCard';
import { CustomComboBuilder } from '../components/combo/CustomComboBuilder';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import {
  CUSTOM_BASE_PRICE,
  CUSTOM_ELITE_EXTRA,
  CUSTOM_MAX_ELITE,
  CUSTOM_MAX_PRICE,
  CUSTOM_PREMIUM_EXTRA,
  ELITE_PRICE,
  combos,
} from '../data/catalog';
import { SITE } from '../data/site';
import { whatsappContactLink } from '../features/order/message';
import { formatBdt } from '../lib/format';

const comparisons = [
  { label: 'Price', regular: '৳300', premium: '৳350', elite: `৳${ELITE_PRICE}`, custom: `৳${CUSTOM_BASE_PRICE}–${CUSTOM_MAX_PRICE}` },
  { label: 'Attars inside', regular: '5', premium: '5', elite: '5 Elite', custom: `5 — your choice (up to ${CUSTOM_MAX_ELITE} Elite)` },
  { label: 'Tasbih', regular: 'Included', premium: 'Premium tasbih', elite: 'Premium tasbih', custom: 'Included' },
  { label: 'Best for', regular: 'First-time gifts', premium: 'A richer gift', elite: 'Designer-style scents', custom: 'A personal gift' },
];

export default function Combos() {
  const readyMade = combos.filter((combo) => !combo.isCustom);

  return (
    <>
      <Seo
        title="Attar combo packages"
        description="Deeniyat gift sets: five attars with a free tasbih from ৳300. Choose Regular, Premium, Elite, or build a custom set from any five attars."
        path="/combos"
        jsonLd={readyMade.map((combo) => ({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: combo.name,
          description: combo.description,
          image: `${SITE.url}${combo.image.src}`,
          brand: { '@type': 'Brand', name: 'Deeniyat' },
          offers: {
            '@type': 'Offer',
            price: combo.price,
            priceCurrency: 'BDT',
            availability: 'https://schema.org/InStock',
          },
        }))}
      />

      <section className="border-b border-line bg-paper-2/40">
        <Container className="py-6 sm:py-10">
          <div className="fade-up grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow">Explore combo packs</p>
              <h1 className="mt-2 max-w-[18ch] text-[clamp(2.1rem,5vw,3.8rem)] leading-[0.95] text-forest">
                Five attars. One free tasbih.
              </h1>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                A small fragrance wardrobe in one box. Go with a ready-made set, or pick the five
                attars you like and we&apos;ll pack them for you.
              </p>
            </div>
            {/* Hidden on phones so the packages appear right away */}
            <div className="hidden grid-cols-2 gap-3 sm:grid">
              <div className="border border-line bg-white px-4 py-3">
                <p className="text-[10px] uppercase tracking-[0.14em] text-olive">Sets from</p>
                <p className="mt-1 font-display text-[32px] leading-none text-forest">
                  {formatBdt(300)}
                </p>
                <p className="mt-1 text-[11px] text-ink-soft/70">Free tasbih inside</p>
              </div>
              <div className="border border-line bg-white px-4 py-3">
                <p className="text-[10px] uppercase tracking-[0.14em] text-olive">Delivery</p>
                <p className="mt-1 font-display text-[32px] leading-none text-forest">
                  {formatBdt(60)}
                </p>
                <p className="mt-1 text-[11px] text-ink-soft/70">Inside Dhaka. Free pickup at BUET &amp; KUET</p>
              </div>
            </div>
          </div>
        </Container>
      </section>


      <Container className="py-8 sm:py-12">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {readyMade.map((combo, index) => (
            <Reveal key={combo.slug} className="h-full" delay={index * 90}>
              <ComboCard combo={combo} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
            <caption className="sr-only">Comparison of Deeniyat combo packages</caption>
            <thead>
              <tr className="border-b border-forest bg-forest text-paper">
                <th scope="col" className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Compare
                </th>
                <th scope="col" className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Regular
                </th>
                <th scope="col" className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Premium
                </th>
                <th scope="col" className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Elite
                </th>
                <th scope="col" className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Custom
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row) => (
                <tr key={row.label} className="border-b border-line bg-white">
                  <th scope="row" className="px-4 py-3 font-medium text-ink-soft">
                    {row.label}
                  </th>
                  <td className="px-4 py-3 text-ink">{row.regular}</td>
                  <td className="px-4 py-3 text-ink">{row.premium}</td>
                  <td className="px-4 py-3 text-ink">{row.elite}</td>
                  <td className="px-4 py-3 text-ink">{row.custom}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Gift, title: 'Gift-ready', text: 'Each set comes in a box with a free tasbih.' },
            { icon: Sparkles, title: 'Real attar oil', text: 'Alcohol-free oils — not alcohol-based perfume.' },
            { icon: MessageCircle, title: 'Personal help', text: 'Not sure which set to pick? Message us on WhatsApp.' },
          ].map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 80}>
              <div className="flex h-full items-start gap-3 border border-line bg-white p-4">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brass-ink" />
                <div>
                  <p className="text-[13px] font-semibold text-forest">{title}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-ink-soft/75">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <CustomComboBuilder />
        </Reveal>

        <Reveal className="mt-14 border border-line bg-white p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="How the custom set works"
                title="Pick five. We’ll handle the rest."
                intro={`Start with the Regular set and swap any pick above. Any five attars cost ৳${CUSTOM_BASE_PRICE}; each Premium pick adds ৳${CUSTOM_PREMIUM_EXTRA} and each Elite pick adds ৳${CUSTOM_ELITE_EXTRA}, with up to ${CUSTOM_MAX_ELITE} Elite attars per set. For all-Premium or all-Elite, the ready-made boxes are the better deal.`}
              />
              <ul className="mt-4 space-y-2 text-[13px] text-ink-soft">
                {[
                  'Premium attars are marked with a star (★) and Elite attars with a diamond (♦) in the picker.',
                  'Every set includes five 3ml roll-on bottles and a free tasbih.',
                  'Want 6ml bottles or a spray? Message us and we’ll give you a price.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-ink" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-line bg-paper p-5 text-center">
              <p className="text-[11px] uppercase tracking-[0.16em] text-olive">Prefer to talk?</p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
                Tell us who the gift is for and we’ll help you pick a set.
              </p>
              <a
                href={whatsappContactLink('আসসালামু আলাইকুম, আমি একটি কম্বো প্যাকেজ সম্পর্কে পরামর্শ চাই।')}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary mt-4 w-full"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
              <Link to="/shop" className="link-arrow mt-4 justify-center">
                Browse single attars <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
