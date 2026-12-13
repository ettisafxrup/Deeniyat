import { LONGEVITY_LABELS, PROJECTION_LABELS } from '../../data/catalog';
import type { Attar, Level } from '../../data/types';

function Meter({ label, level, text }: { label: string; level: Level; text: string }) {
  return (
    <div className="border border-line bg-paper px-3 py-2.5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-olive">{label}</p>
      <div className="mt-1.5 flex items-center gap-2">
        <span className="flex gap-1" aria-hidden="true">
          {[1, 2, 3].map((step) => (
            <span
              key={step}
              className={`h-1.5 w-6 rounded-full ${step <= level ? 'bg-brass' : 'bg-line'}`}
            />
          ))}
        </span>
        <span className="text-[13px] font-semibold text-forest">{text}</span>
      </div>
    </div>
  );
}

/** Notes pyramid plus longevity and projection — the first thing people ask about a scent. */
export function ScentProfile({ attar }: { attar: Attar }) {
  const tiers = [
    { label: 'Top notes', hint: 'First few minutes', notes: attar.notes.top },
    { label: 'Heart notes', hint: 'The main character', notes: attar.notes.heart },
    { label: 'Base notes', hint: 'What stays on skin', notes: attar.notes.base },
  ];

  return (
    <section aria-label="Scent profile" className="mt-5 rounded-[4px] border border-line bg-white p-4 sm:p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-ink">
        Scent profile
      </p>

      <dl className="mt-3 space-y-2.5">
        {tiers.map((tier) => (
          <div key={tier.label} className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:items-baseline">
            <dt>
              <span className="block text-[12px] font-semibold text-forest">{tier.label}</span>
              <span className="block text-[10.5px] text-ink-soft/65">{tier.hint}</span>
            </dt>
            <dd className="flex flex-wrap gap-1.5">
              {tier.notes.map((note) => (
                <span
                  key={note}
                  className="rounded-full border border-line bg-paper px-2.5 py-1 text-[12px] text-ink"
                >
                  {note}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Meter label="Longevity" level={attar.longevity} text={LONGEVITY_LABELS[attar.longevity]} />
        <Meter label="Projection" level={attar.projection} text={PROJECTION_LABELS[attar.projection]} />
      </div>
      <p className="mt-2 text-[10.5px] leading-relaxed text-ink-soft/60">
        On skin, in normal weather. Attar oils sit closer than sprays; a spray bottle projects a
        little more.
      </p>
    </section>
  );
}
