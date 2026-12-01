import { Link } from 'react-router-dom';
import { Droplets, ShieldCheck, Gift, MapPin, ArrowRight } from 'lucide-react';

const promises = [
  { icon: Droplets, title: 'Alcohol-free', text: 'Pure non-alcoholic attars' },
  { icon: ShieldCheck, title: 'Halal-conscious', text: 'Transparent & honest' },
  { icon: Gift, title: 'Free tasbih', text: 'With every combo set' },
  { icon: MapPin, title: 'Campus pickup', text: 'Free at BUET & KUET' },
];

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
              Pure attar,
              <br />
              <span className="text-brand-accent">pure intention.</span>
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

          {/* Arched image — echoes a mihrab */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 arch-frame border border-brand-accent/50" aria-hidden="true" />
            <div className="arch-frame overflow-hidden aspect-[4/5] bg-brand-primary shadow-2xl">
              <img
                src="/images/ameer-al-oud.jpg"
                alt="Ameer Al Oud attar bottle"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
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
