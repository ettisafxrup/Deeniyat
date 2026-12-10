import {
  ArrowRight,
  Droplets,
  MapPin,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CustomComboBuilder } from '../components/combo/CustomComboBuilder';
import { ProductCard } from '../components/product/ProductCard';
import { ProductImage } from '../components/ui/ProductImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Seo } from '../components/ui/Seo';
import { Accordion } from '../components/ui/Accordion';
import {
  FAQ,
  FOUNDERS,
  SITE,
  STORY,
} from '../data/site';
import {
  FAMILIES,
  attars,
  combos,
  getAttar,
} from '../data/catalog';
import { formatBdt } from '../lib/format';
import { whatsappContactLink } from '../features/order/message';

const promises = [
  { icon: Droplets, title: 'Alcohol-free', text: 'Pure attar oils' },
  { icon: ShieldCheck, title: 'Halal-conscious', text: 'Honest ingredients' },
  { icon: Truck, title: 'Across Bangladesh', text: 'COD or bKash' },
  { icon: MapPin, title: 'Campus pickup', text: 'Free at BUET & KUET' },
];

const steps = [
  { number: '01', title: 'Choose a scent', text: 'Pick an attar or a gift set. Prices and sizes are on every card.' },
  { number: '02', title: 'Fill the form', text: 'Name, phone and address. No account, password or app.' },
  { number: '03', title: 'We confirm', text: 'Your order is saved and we confirm it on WhatsApp.' },
];

export default function Home() {
  const hero = getAttar('ahsas-al-arabian');
  const featured = attars.slice(0, 8);
  const featuredCombos = combos.filter((combo) => !combo.isCustom);
  const premiumCombo = featuredCombos.find((combo) => combo.slug === 'premium');

  return (
    <>
      <Seo
        title="Alcohol-free attar in Bangladesh"
        description="Shop 11 alcohol-free attar oils in 3ml and 6ml. Roll-on or spray, cash on delivery or bKash, delivered across Bangladesh. Free pickup at BUET and KUET."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: SITE.name,
          url: SITE.url,
          logo: `${SITE.url}/media/brand/logo-mark-512.png`,
          sameAs: [SITE.facebook],
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: `+${SITE.whatsapp.intl}`,
            contactType: 'customer service',
            areaServed: 'BD',
            availableLanguage: ['en', 'bn'],
          },
        }}
      />

      <section className="border-b border-line">
        <div className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow">Pure attar, pure intention</p>
            <h1 className="mt-4 max-w-[13ch] text-[clamp(2.9rem,7vw,5.6rem)] leading-[0.95] text-forest">
              Alcohol-free attar, made for every day.
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">
              Eleven attar oils in 3ml and 6ml. Roll-on or spray. Delivered across Bangladesh with
              cash on delivery, bKash or free campus pickup.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link to="/shop" className="btn btn-primary">
                Shop the collection <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/combos" className="btn btn-secondary">
                Build a gift set
              </Link>
            </div>
            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-ink-soft/70">
              <span>No account needed</span>
              <span aria-hidden="true">·</span>
              <span>We confirm on WhatsApp</span>
              <span aria-hidden="true">·</span>
              <span>Prices in BDT</span>
            </p>
          </div>

          <div className="relative mx-auto mb-8 w-full max-w-[400px] pb-6 lg:mr-0 lg:max-w-[430px]">
            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-full w-full border border-brass/35 sm:-left-4 sm:-top-4"
            />
            {hero && (
              <div className="relative">
                <ProductImage
                  image={hero.image}
                  priority
                  sizes="(min-width: 1024px) 430px, 80vw"
                  className="aspect-[4/5] border border-line"
                />
                <div className="absolute -right-3 top-6 border border-line bg-paper px-3.5 py-2.5 sm:-right-5">
                  <p className="text-[9px] uppercase tracking-[0.16em] text-olive">From</p>
                  <p className="font-display text-[24px] leading-none text-forest">{formatBdt(70)}</p>
                </div>
              </div>
            )}
            {hero && (
              <div className="absolute inset-x-4 bottom-0 flex items-center justify-between gap-3 border border-line bg-paper px-4 py-3">
                <div className="min-w-0">
                  <p className="text-[9px] uppercase tracking-[0.16em] text-olive">Featured</p>
                  <p className="mt-0.5 truncate text-[13px] font-semibold text-forest">{hero.name}</p>
                </div>
                <Link
                  to={`/attar/${hero.slug}`}
                  className="shrink-0 text-[11px] font-semibold text-forest underline decoration-brass underline-offset-4"
                >
                  View
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper-2/50">
        <div className="container-page grid grid-cols-2 gap-5 py-6 lg:grid-cols-4">
          {promises.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-forest">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[12px] font-semibold text-forest">{title}</p>
                <p className="mt-0.5 text-[11px] text-ink-soft/70">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            eyebrow="The collection"
            title="Find your character."
            intro="From clean aquatics to deep oud. Every attar comes in 3ml and 6ml, as a roll-on or a spray."
          />
          <Link to="/shop" className="link-arrow mb-1">
            View all 11 attars <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {FAMILIES.filter((family) => family.id !== 'all').map((family) => (
            <Link
              key={family.id}
              to={`/shop?family=${family.id}`}
              className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] font-medium text-ink-soft transition-colors hover:border-forest hover:text-forest"
            >
              {family.label}
            </Link>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((attar) => (
            <ProductCard key={attar.slug} attar={attar} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-page grid gap-8 py-14 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <div className="relative order-2 lg:order-1">
            {premiumCombo && (
              <ProductImage
                image={premiumCombo.image}
                sizes="(min-width: 1024px) 50vw, 90vw"
                className="aspect-[16/10] border border-line"
              />
            )}
            <div className="absolute -bottom-4 left-4 border border-line bg-paper px-3 py-2 text-[11px] text-forest sm:left-6">
              Free premium tasbih
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow">Gift sets</p>
            <h2 className="mt-3 max-w-[14ch] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1] text-forest">
              Five attars. One free tasbih.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft">
              Ready-made sets start at {formatBdt(300)}. Choose the Regular box, the Premium box, or
              build a custom set with any five attars.
            </p>
            <div className="mt-5 grid max-w-md grid-cols-2 gap-3">
              {featuredCombos.map((combo) => (
                <div key={combo.slug} className="rounded-[2px] border border-line bg-paper px-4 py-3">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-olive">{combo.name}</p>
                  <p className="mt-1 font-display text-[26px] leading-none text-forest">
                    {formatBdt(combo.price)}
                  </p>
                  <p className="mt-1 text-[11px] text-ink-soft/70">{combo.gift}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link to="/combos" className="btn btn-primary">
                Explore combos <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/combos#custom" className="btn btn-secondary">
                Build your own
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <SectionHeading
          eyebrow="How it works"
          title="Order in under a minute."
          intro="No account. No password. No app. Just the details we need to deliver your attar."
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="border-t border-line pt-4">
              <p className="font-display text-[30px] leading-none text-brass-ink">{step.number}</p>
              <h3 className="mt-3 text-[22px] leading-tight text-forest">{step.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1] text-forest">
              From Notre Dame to Deeniyat.
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-ink-soft">{STORY.intro}</p>
            <Link to="/story" className="link-arrow mt-5">
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <figure key={founder.name} className="border border-line bg-paper">
                <img
                  src={founder.image.src}
                  srcSet={founder.image.srcSet}
                  sizes="(min-width: 640px) 25vw, 90vw"
                  width={founder.image.width}
                  height={founder.image.height}
                  alt={founder.image.alt}
                  loading="lazy"
                  style={{ objectPosition: founder.focus }}
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="p-4">
                  <p className="text-[14px] font-semibold text-forest">{founder.name}</p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-olive">
                    {founder.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Beyond the catalogue</p>
            <h2 className="mt-3 max-w-[15ch] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1] text-forest">
              Looking for a 30ml bottle?
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft">
              We take requests for any attar or perfume in 30ml and above. Message us with the
              fragrance name and we will confirm availability and price.
            </p>
            <a
              href={whatsappContactLink('আসসালামু আলাইকুম, আমি একটি ৩০ মিলি বা বড় সাইজের আতর সম্পর্কে জানতে চাই।')}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-6"
            >
              Ask on WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="border border-line bg-white p-5 sm:p-7">
            <p className="eyebrow mb-3">Common questions</p>
            <Accordion
              items={FAQ.slice(0, 4).map((item, index) => ({
                value: `home-faq-${index}`,
                title: item.question,
                content: item.answer,
              }))}
            />
            <Link to="/faq" className="link-arrow mt-5">
              Read all questions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-page pb-8">
        <CustomComboBuilder />
      </div>
    </>
  );
}
