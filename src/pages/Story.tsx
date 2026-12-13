import { ArrowRight, GraduationCap, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { Seo } from '../components/ui/Seo';
import { attars } from '../data/catalog';
import { FOUNDERS, STORY } from '../data/site';

const icons = [ShieldCheck, Heart, Sparkles];

export default function Story() {
  return (
    <>
      <Seo
        title="Our story"
        description="Deeniyat began with two school friends from Notre Dame College building an honest, alcohol-free attar brand for Bangladesh."
        path="/story"
      />

      <section className="border-b border-line">
        <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div className="fade-up">
            <p className="eyebrow">{STORY.eyebrow}</p>
            <h1 className="mt-3 max-w-[16ch] text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[0.95] text-forest">
              {STORY.title}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft">{STORY.intro}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link to="/shop" className="btn btn-primary">
                Shop attars <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Talk to us
              </Link>
            </div>
          </div>

          <div className="fade-up relative mx-auto w-full max-w-md" style={{ animationDelay: '120ms' }}>
            <div className="border border-line bg-forest-deep p-8 text-center text-paper">
              <p className="eyebrow text-brass-soft">Since day one</p>
              <p className="mt-4 font-display text-[clamp(2rem,4vw,2.8rem)] leading-[1.05]">
                Pure attar.
                <br />
                Pure intention.
              </p>
              <p lang="ar" dir="rtl" className="mt-6 font-arabic text-[26px] leading-none text-brass-soft">
                جَزَاكُمُ ٱللَّٰهُ خَيْرًا
              </p>
              <p className="mt-5 text-[12px] leading-relaxed text-paper/55">
                A small Bangladeshi brand run by two friends, with a simple standard: sell only what
                we would wear ourselves.
              </p>
            </div>
            <div className="absolute -bottom-3 -right-3 border border-line bg-paper px-4 py-2 text-[11px] text-forest">
              Dhaka · Bangladesh
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3rem)] leading-[1.02] text-forest">
              The same corridor. A new direction.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-4 text-[15px] leading-relaxed text-ink-soft">
              {STORY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {FOUNDERS.map((founder, index) => (
            <Reveal key={founder.name} className="h-full" delay={index * 110}>
              <article className="h-full border border-line bg-white">
              <img
                src={founder.image.src}
                srcSet={founder.image.srcSet}
                sizes="(min-width: 640px) 45vw, 92vw"
                width={founder.image.width}
                height={founder.image.height}
                alt={founder.image.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: founder.focus }}
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-[26px] leading-tight text-forest">{founder.name}</h3>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-ink">
                  {founder.role}
                </p>
                <p className="mt-3 flex items-start gap-2 text-[12px] leading-relaxed text-ink-soft">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-forest/50" />
                  {founder.university}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-soft/80">{founder.bio}</p>
              </div>
              </article>
            </Reveal>
          ))}
        </div>

        <section className="mt-14 border-t border-line pt-10">
          <Reveal>
            <p className="eyebrow">What we stand for</p>
          </Reveal>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {STORY.values.map((value, index) => {
              const Icon = icons[index] ?? ShieldCheck;
              return (
                <Reveal key={value.title} delay={index * 90}>
                  <div className="h-full border border-line bg-white p-5">
                    <Icon className="h-5 w-5 text-brass-ink" />
                    <h3 className="mt-3 text-[20px] leading-tight text-forest">{value.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{value.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <Reveal className="mt-12 flex flex-col items-start justify-between gap-5 border border-line bg-forest-deep p-6 text-paper sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-soft">
              Try the collection
            </p>
            <p className="mt-2 max-w-lg font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight">
              {attars.length} attars. Start with a 3ml and find your scent.
            </p>
          </div>
          <Link to="/shop" className="btn btn-paper shrink-0">
            Shop now <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </Container>
    </>
  );
}
