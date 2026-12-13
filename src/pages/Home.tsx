import {
  ArrowRight,
  Droplets,
  MapPin,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CustomComboBuilder } from '../components/combo/CustomComboBuilder';
import { HeroShowcase } from '../components/home/HeroShowcase';
import { AtAGlance } from '../components/home/AtAGlance';
import { ProductCard } from '../components/product/ProductCard';
import { ProductImage } from '../components/ui/ProductImage';
import { Reveal } from '../components/ui/Reveal';
import { Typewriter } from '../components/ui/Typewriter';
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
  getCustomPrice,
} from '../data/catalog';
import { formatBdt } from '../lib/format';
import { prefetchRoute } from '../lib/prefetch';
import { whatsappContactLink } from '../features/order/message';

const ATTAR_NAMES = attars.map((attar) => attar.name);

const promises = [
  { icon: Droplets, title: 'Alcohol-free', text: 'Pure attar oils' },
  { icon: ShieldCheck, title: 'Halal-conscious', text: 'Honest ingredients' },
  { icon: Truck, title: 'Across Bangladesh', text: 'COD or bKash' },
  { icon: MapPin, title: 'Campus pickup', text: 'Free at BUET & KUET' },
];

const steps = [
  { number: '01', title: 'Pick a scent', text: 'Choose an attar or a gift set. Prices and sizes are right on each card.' },
  { number: '02', title: 'Fill in the form', text: 'Just your name, phone and address — no account, password or app.' },
  { number: '03', title: 'We confirm on WhatsApp', text: 'Your order goes through and we message you on WhatsApp to confirm.' },
];

export default function Home() {
  const featured = attars.slice(0, 8);

  return (
    <>
      <Seo
        title="Alcohol-free attar in Bangladesh"
        description={`Shop ${attars.length} alcohol-free attar oils in 3ml and 6ml, roll-on or spray. Cash on delivery or bKash across Bangladesh, with free pickup at BUET and KUET.`}
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: SITE.name,
          url: SITE.url,
          logo: `${SITE.url}/media/brand/logo-mark-512.png`,
          sameAs: [SITE.facebook, SITE.instagram],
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
          <div className="min-w-0">
            <p className="eyebrow fade-up">Pure attar, pure intention</p>
            <h1
              className="fade-up mt-4 max-w-[13ch] text-[clamp(2.9rem,7vw,5.6rem)] leading-[0.95] text-forest"
              style={{ animationDelay: '70ms' }}
            >
              Alcohol-free attar, made for every day.
            </h1>
            <p
              className="fade-up mt-6 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base"
              style={{ animationDelay: '140ms' }}
            >
              {attars.length} attar oils in 3ml and 6ml, roll-on or spray. We deliver across Bangladesh —
              cash on delivery, bKash, or free pickup at BUET and KUET.
            </p>
            <p
              className="fade-up mt-4 flex min-h-6 items-baseline text-[13px] text-ink-soft"
              style={{ animationDelay: '200ms' }}
            >
              <span className="sr-only">
                Exploring scents including {ATTAR_NAMES.join(', ')}.
              </span>
              <span aria-hidden="true" className="inline-flex items-baseline gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                  Exploring
                </span>
                <span className="text-[15px]">
                  <Typewriter words={ATTAR_NAMES} />
                </span>
              </span>
            </p>
            <div
              className="fade-up mt-6 flex flex-wrap gap-2.5"
              style={{ animationDelay: '260ms' }}
            >
              <Link to="/shop" className="btn btn-primary">
                Shop the collection <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/combos" className="btn btn-secondary">
                Build a gift set
              </Link>
            </div>
            <p
              className="fade-up mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-ink-soft/70"
              style={{ animationDelay: '320ms' }}
            >
              <span>No account needed</span>
              <span aria-hidden="true">·</span>
              <span>We confirm on WhatsApp</span>
              <span aria-hidden="true">·</span>
              <span>Prices in BDT</span>
            </p>
          </div>

          <div className="fade-up min-w-0" style={{ animationDelay: '150ms' }}>
            <HeroShowcase items={attars} />
          </div>
        </div>
      </section>

      <AtAGlance />

      <section className="border-b border-line bg-paper-2/50">
        <div className="container-page grid grid-cols-2 gap-5 py-6 lg:grid-cols-4">
          {promises.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 70}>
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-forest">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[12px] font-semibold text-forest">{title}</p>
                  <p className="mt-0.5 text-[11px] text-ink-soft/70">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-page py-14 sm:py-20">
          <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div>
              <p className="eyebrow">Explore combo packs</p>
              <h2 className="mt-3 max-w-[16ch] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1] text-forest">
                Five attars. One free tasbih.
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft">
                Ready-made sets start at {formatBdt(300)}. Choose the Regular, Premium or Elite box, or
                build a custom set with any five attars.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link to="/combos" className="btn btn-primary">
                Explore combos <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/combos#custom" className="btn btn-secondary">
                Build your own
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 lg:grid-cols-4">
            {combos.map((combo, index) => (
              <Reveal key={combo.slug} delay={index * 80}>
                <Link
                  to={`/combos#${combo.slug}`}
                  onMouseEnter={() => prefetchRoute('/combos')}
                  className="group block"
                >
                  <ProductImage
                    image={combo.image}
                    sizes="(min-width: 1024px) 23vw, 46vw"
                    className="aspect-[4/3] rounded-[6px] border border-line transition-colors duration-300 group-hover:border-forest/50"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[17px] leading-tight text-forest sm:text-[22px]">
                      {combo.name}
                    </h3>
                    <p className="shrink-0 whitespace-nowrap font-display text-[17px] leading-none text-forest sm:text-[22px]">
                      {combo.isCustom && (
                        <span className="mr-1 font-sans text-[9px] uppercase tracking-[0.1em] text-olive">
                          from
                        </span>
                      )}
                      {formatBdt(combo.isCustom ? getCustomPrice([]) : combo.price)}
                    </p>
                  </div>
                  <p className="mt-1 text-[11px] text-ink-soft/75 sm:text-[12px]">
                    {combo.isCustom ? 'Any 5 attars' : '5 attars'} · {combo.gift.toLowerCase()}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow="The collection"
              title="Find your character."
              intro="From clean aquatics to deep oud. Every attar comes in 3ml and 6ml, as a roll-on or a spray."
            />
            <Link to="/shop" className="link-arrow mb-1">
              View all {attars.length} attars <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="mt-7 flex flex-wrap gap-2">
            {FAMILIES.filter((family) => family.id !== 'all').map((family) => (
              <Link
                key={family.id}
                to={`/shop?family=${family.id}`}
                className="press rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] font-medium text-ink-soft hover:border-forest hover:text-forest"
              >
                {family.label}
              </Link>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((attar, index) => (
            <Reveal key={attar.slug} className="h-full" delay={(index % 4) * 70}>
              <ProductCard attar={attar} />
            </Reveal>
          ))}
        </div>
      </section>


      <section className="container-page py-14 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Order in under a minute."
            intro="No account. No password. No app. Just the details we need to deliver your attar."
          />
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 90}>
              <div className="border-t border-line pt-4">
                <p className="font-display text-[30px] leading-none text-brass-ink">{step.number}</p>
                <h3 className="mt-3 text-[22px] leading-tight text-forest">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1] text-forest">
              From Notre Dame to Deeniyat.
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-ink-soft">{STORY.intro}</p>
            <Link to="/story" className="link-arrow mt-5">
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {FOUNDERS.map((founder, index) => (
              <Reveal key={founder.name} delay={index * 110}>
                <figure className="h-full border border-line bg-paper">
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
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
          </Reveal>
          <Reveal className="border border-line bg-white p-5 sm:p-7" delay={120}>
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
          </Reveal>
        </div>
      </section>

      <Reveal className="container-page pb-8">
        <CustomComboBuilder />
      </Reveal>
    </>
  );
}
