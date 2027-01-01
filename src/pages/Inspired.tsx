import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { Seo } from '../components/ui/Seo';
import { FacebookIcon } from '../components/ui/SocialIcons';
import { getAttar, getAttarPrice } from '../data/catalog';
import { INSPIRED_GROUP, INSPIRED_ITEMS, INSPIRED_REQUEST_COPY, inspiredImage } from '../data/inspired';
import { SITE } from '../data/site';
import { whatsappContactLink } from '../features/order/message';
import { formatBdt } from '../lib/format';

export default function Inspired() {
  return (
    <>
      <Seo
        title="Inspired perfume"
        description="Deeniyat's inspired perfumes — Dior Sauvage, Bleu de Chanel, Creed, Lattafa Khamrah, Hawas Ice, Cool Water and more. Pure perfume oil or perfume spray, 3ml to 100ml, delivered across Bangladesh."
        path="/inspired"
        image={INSPIRED_GROUP.src}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Deeniyat inspired perfume',
          itemListElement: INSPIRED_ITEMS.filter((item) => item.attarSlug).map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${SITE.url}/attar/${item.attarSlug}`,
            name: item.name,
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
              Our own take on the scents people ask for most. Choose pure perfume oil (no alcohol)
              or a perfume spray, from 3 ml up to 100 ml, on each scent&apos;s page.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <Reveal className="overflow-hidden border border-line bg-white">
          <img
            src={INSPIRED_GROUP.src}
            srcSet={INSPIRED_GROUP.srcSet}
            sizes="(min-width: 1280px) 1144px, 100vw"
            width={INSPIRED_GROUP.width}
            height={INSPIRED_GROUP.height}
            alt="The Deeniyat inspired collection: Vampire Blood, Bleu de Chanel, Dior Sauvage, Hawas Ice, Hawas Fire, Lattafa Khamrah and Ehsas Al Arabia"
            fetchPriority="high"
            decoding="async"
            className="h-auto w-full"
          />
        </Reveal>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {INSPIRED_ITEMS.map((item, index) => {
            const image = inspiredImage(item);
            const attar = item.attarSlug ? getAttar(item.attarSlug) : undefined;
            const from = attar ? getAttarPrice(attar, '15ml', 'roll-on') : null;
            const href = attar ? `/attar/${attar.slug}` : null;
            const ask = whatsappContactLink(`আসসালামু আলাইকুম, আমি ${item.name} পারফিউম সম্পর্কে জানতে চাই।`);
            const photo = (
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes="(min-width: 1024px) 380px, 50vw"
                alt={`${item.name} by Deeniyat`}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            );
            return (
              <li key={item.image} className="flex">
                <Reveal delay={(index % 4) * 70} className="group flex w-full flex-col border border-line bg-white">
                  {href ? (
                    <Link to={href} className="block overflow-hidden" aria-label={`${item.name} — view details`}>
                      {photo}
                    </Link>
                  ) : (
                    <div className="overflow-hidden">{photo}</div>
                  )}
                  <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                    {item.inspiredBy && (
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-olive sm:text-[11px]">
                        Inspired by {item.inspiredBy}
                      </p>
                    )}
                    <h2 className="mt-1 font-display text-[20px] leading-tight text-forest sm:text-[24px]">{item.name}</h2>
                    <p className="mt-1.5 line-clamp-3 flex-1 text-[12.5px] leading-relaxed text-ink-soft sm:text-[13.5px]">
                      {attar?.description ?? 'A new scent in our collection. Message us for notes, sizes and price.'}
                    </p>
                    {from !== null && (
                      <p className="mt-3 text-[12.5px] text-ink-soft sm:text-[13px]">
                        15 ml from <strong className="text-forest">{formatBdt(from)}</strong>
                      </p>
                    )}
                    {href ? (
                      <Link to={href} className="btn btn-primary mt-3 w-full px-2">
                        View and order <ArrowRight className="hidden h-4 w-4 sm:block" />
                      </Link>
                    ) : (
                      <a href={ask} target="_blank" rel="noreferrer" className="btn btn-secondary mt-3 w-full px-2">
                        <MessageCircle className="h-4 w-4" /> Ask for price
                      </a>
                    )}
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
          endorsed by, Dior, Chanel, Creed, Lattafa, Rasasi, Davidoff or any other perfume house. Their names
          are used only to describe the scent.
        </p>
      </Container>
    </>
  );
}
