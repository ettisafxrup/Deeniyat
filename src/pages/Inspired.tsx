import { ArrowRight, MessageCircle } from 'lucide-react';
import { FacebookIcon } from '../components/ui/SocialIcons';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { Seo } from '../components/ui/Seo';
import { getAttar, getAttarPrice } from '../data/catalog';
import { INSPIRED_ITEMS, INSPIRED_REQUEST_COPY, inspiredImage, type InspiredItem } from '../data/inspired';
import { SITE } from '../data/site';
import { whatsappContactLink } from '../features/order/message';
import { formatBdt } from '../lib/format';

export default function Inspired() {
  const cards = INSPIRED_ITEMS.map((item) => ({ item, attar: getAttar(item.slug) })).filter(
    (card): card is { item: InspiredItem; attar: NonNullable<ReturnType<typeof getAttar>> } =>
      Boolean(card.attar),
  );

  return (
    <>
      <Seo
        title="Inspired perfume"
        description="Deeniyat's take on Dior Sauvage, Bleu de Chanel and Lattafa Khamrah — pure perfume oil or perfume spray, 3ml to 100ml, delivered across Bangladesh."
        path="/inspired"
        image={inspiredImage(INSPIRED_ITEMS[0]).src}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Deeniyat inspired perfume',
          itemListElement: cards.map(({ attar }, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${SITE.url}/attar/${attar.slug}`,
            name: attar.name,
          })),
        }}
      />

      <section className="border-b border-line bg-paper-2/40">
        <Container className="py-10 sm:py-14">
          <p className="eyebrow fade-up">Inspired perfume</p>
          <div className="fade-up mt-3 max-w-2xl" style={{ animationDelay: '70ms' }}>
            <h1 className="text-[clamp(2.15rem,4.2vw,3.5rem)] leading-[1.02] text-forest">
              Loved designer scents, in a Deeniyat bottle.
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
              Our own take on three favourites. Choose pure perfume oil (no alcohol) or a perfume
              spray, from 3 ml up to 100 ml, on each scent&apos;s page.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ item, attar }, index) => {
            const image = inspiredImage(item);
            const from = getAttarPrice(attar, '15ml', 'roll-on');
            return (
              <li key={item.slug} className="flex">
              <Reveal delay={index * 90} className="group flex w-full flex-col border border-line bg-white">
                <Link to={`/attar/${attar.slug}`} className="block overflow-hidden" aria-label={`${attar.name} — view details`}>
                  <img
                    src={image.src}
                    srcSet={image.srcSet}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    alt={`${attar.name} by Deeniyat — gold label on the bottle`}
                    width={item.width}
                    height={item.height}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    style={{ objectPosition: item.focus }}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                    Inspired by {item.inspiredBy}
                  </p>
                  <h2 className="mt-1.5 font-display text-[28px] leading-tight text-forest">{attar.name}</h2>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-ink-soft">{attar.description}</p>
                  {from !== null && (
                    <p className="mt-4 text-[13px] text-ink-soft">
                      15 ml from <strong className="text-forest">{formatBdt(from)}</strong>
                      <span className="text-ink-soft/70"> · 3 ml from {formatBdt(attar.prices['3ml'])}</span>
                    </p>
                  )}
                  <Link to={`/attar/${attar.slug}`} className="btn btn-primary mt-4 w-full">
                    View and order <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 grid gap-5 border border-line bg-paper-2/50 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
          <div>
            <p className="font-display text-[22px] text-forest">{INSPIRED_REQUEST_COPY.title}</p>
            <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-ink-soft">{INSPIRED_REQUEST_COPY.text}</p>
          </div>
          <div className="flex flex-col gap-2 sm:min-w-[210px]">
            <a
              href={whatsappContactLink(INSPIRED_REQUEST_COPY.whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp {SITE.whatsapp.display}
            </a>
            <a href={SITE.facebook} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <FacebookIcon /> Message on Facebook
            </a>
          </div>
        </div>

        <p className="mt-6 text-[11.5px] leading-relaxed text-ink-soft/70">
          Inspired scent profiles only. Deeniyat is independent and is not affiliated with, or
          endorsed by, Dior, Chanel or Lattafa. Their names are used only to describe the scent.
        </p>
      </Container>
    </>
  );
}
