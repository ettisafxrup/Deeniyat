import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Droplets, ShieldCheck, Gift, MapPin, ArrowRight } from 'lucide-react';

const promises = [
  { icon: Droplets, title: 'Alcohol-free', text: 'Pure non-alcoholic attars' },
  { icon: ShieldCheck, title: 'Halal-conscious', text: 'Transparent & honest' },
  { icon: Gift, title: 'Free tasbih', text: 'With every combo set' },
  { icon: MapPin, title: 'Campus pickup', text: 'Free at BUET & KUET' },
];

// Photos that rotate inside the arch (kept to the calmer, classic attars)
const slides = [
  { src: '/images/ameer-al-oud.jpg', name: 'Ameer Al Oud' },
  { src: '/images/white-oud.jpg', name: 'White Oud' },
  { src: '/images/ahsas-al-arabian.jpg', name: 'Ahsas Al-Arabian' },
  { src: '/images/jannatul-firdaus.jpg', name: 'Jannatul Firdaus' },
  { src: '/images/green-musk.jpg', name: 'Green Musk / Kasturi' },
  { src: '/images/salma.jpg', name: 'Salma' },
];

const SLIDE_MS = 4000;

function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduceMotion) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(id);
  }, [paused, active]);

  return (
    <div
      className="relative mx-auto w-full max-w-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="absolute -inset-3 arch-frame border border-brand-accent/50" aria-hidden="true" />

      <div className="relative arch-frame overflow-hidden aspect-[4/5] bg-brand-primary shadow-2xl">
        {slides.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={i === active ? `${slide.name} attar bottle` : ''}
            aria-hidden={i !== active}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              i === active ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Name of the attar currently showing */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/90 to-transparent pt-12 pb-4 text-center">
          <p className="font-serif text-xl text-brand-accent-soft">{slides[active].name}</p>
        </div>
      </div>

      {/* Dots */}
      <div className="relative mt-6 flex justify-center gap-2" role="tablist" aria-label="Choose photo">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Show ${slide.name}`}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              i === active ? 'w-7 bg-brand-accent' : 'w-2 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-deep pattern-islamic text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-deep/60 via-transparent to-brand-primary/70 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <p className="font-sans text-brand-accent-soft text-sm mb-3">আসসালামু আলাইকুম — Welcome</p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05]">
              Pure Attar
              <br />
              <span className="text-brand-accent">Pure Intention</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Premium, alcohol-free fragrances for the believer’s everyday — from soft florals to deep Arabian oud,
              prepared with care and honesty.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="#collection"
                className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-soft text-brand-deep font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full transition-colors"
              >
                Shop the collection <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 border border-brand-accent/70 hover:bg-white/10 text-brand-accent-soft font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-full transition-colors"
              >
                View combo sets
              </Link>
            </div>
          </div>

          <HeroSlideshow />
        </div>
      </section>

      {/* Promise strip */}
      <section className="bg-brand-light border-b border-brand-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {promises.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-brand-sage text-brand-primary flex items-center justify-center shrink-0 border border-brand-accent/30">
                <Icon className="w-5 h-5" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-brand-primary">{title}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
