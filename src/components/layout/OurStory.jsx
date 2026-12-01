import { Gamepad2, Trophy, Coffee, Moon, GraduationCap, Handshake } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const team = [
  {
    name: 'Shouhardo Mahmud',
    role: 'Founder & CEO',
    uni: 'KUET — Electrical & Electronic Engineering (EEE)',
    image: '/images/shouhardo.jpg',
    hobbies: [
      { label: 'Sleeping', Icon: Moon },
      { label: 'Adda', Icon: Coffee },
    ],
  },
  {
    name: 'Meherab Hasan',
    role: 'Co-Founder',
    uni: 'BUET — Urban & Regional Planning (URP)',
    image: '/images/meherab.jpg',
    hobbies: [
      { label: 'Gaming', Icon: Gamepad2 },
      { label: 'Football', Icon: Trophy },
      { label: 'Adda', Icon: Coffee },
    ],
  },
];

// The single "Our Story" block, used by the About page.
export default function OurStory() {
  return (
    <section id="story" className="max-w-5xl mx-auto px-4 sm:px-8 py-16">
      <SectionHeading eyebrow="Who we are" title="Our Story" />

      <div className="bg-white border border-brand-primary/10 rounded-3xl p-6 sm:p-12 shadow-sm">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="inline-flex items-center gap-2 bg-brand-sage text-brand-primary text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-brand-accent/40">
            <Handshake className="w-3.5 h-3.5" /> The Brotherhood
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-brand-primary leading-tight">
            From Backbenches to the Founders of a Halal Dream
          </h3>

          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            We started as two childhood friends, sharing the very same school benches and walking through the exact
            same dreamy Notre Dame College corridors. As time moved on, life took us down different paths — one
            heading to engineering and the other to urban planning.
          </p>
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            Now as adults, despite the distance between our campuses, our shared core values brought us back together.
            Driven by a deep passion for premium fragrances and an unwavering commitment to purity, we united to
            materialize our ultimate dream: establishing a 100% transparent, premium, and halal lifestyle brand —{' '}
            <span className="text-brand-primary font-bold">DEENIYAT ESSENCE</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 pt-10 border-t border-dashed border-brand-accent/50">
          {team.map((member) => (
            <div
              key={member.name}
              className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5 bg-brand-light p-5 rounded-2xl border border-brand-primary/10"
            >
              <div className="w-28 h-28 rounded-full bg-brand-sage overflow-hidden shrink-0 border-2 border-brand-accent/70 shadow">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover object-center" />
              </div>

              <div className="space-y-2 flex-1 min-w-0">
                <div>
                  <h4 className="font-serif text-2xl font-semibold text-brand-primary leading-tight">{member.name}</h4>
                  <p className="text-xs uppercase tracking-widest font-bold text-brand-accent mt-0.5">{member.role}</p>
                </div>

                <p className="text-xs text-zinc-500 leading-relaxed flex items-start gap-1.5 justify-center sm:justify-start">
                  <GraduationCap className="w-4 h-4 shrink-0 text-brand-primary/60" />
                  <span>{member.uni}</span>
                </p>

                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-1">
                  {member.hobbies.map(({ label, Icon }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1 bg-white border border-brand-primary/10 text-zinc-600 text-[11px] font-semibold px-2.5 py-1 rounded-full"
                    >
                      <Icon className="w-3 h-3 text-brand-primary/60" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
