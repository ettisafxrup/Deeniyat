import { Truck, PackageCheck, Undo2, Info } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';

const policies = [
  {
    icon: Truck,
    title: 'Delivery promise',
    points: [
      'We deliver within 3 days inside Dhaka and within 5 days outside Dhaka.',
      'If we fail to deliver within that time, the delivery charge will be complimentary from us.',
    ],
    note: 'Not applicable in case of natural or human-made catastrophes.',
  },
  {
    icon: PackageCheck,
    title: 'Damaged parcel',
    points: [
      'If your parcel arrives damaged, we will give you a fresh one in exchange.',
      'The delivery charge for the replacement is on us.',
    ],
  },
  {
    icon: Undo2,
    title: 'Returns by the customer',
    points: [
      'If you choose to return the parcel on your own, you only need to pay the delivery charge.',
      'If you paid in advance through bKash, the price of the attar will be refunded to you.',
    ],
  },
];

export default function Policy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-16">
      <SectionHeading
        eyebrow="Our commitment"
        title="Delivery & Return Policy"
        subtitle="We want you to receive your attar safely and on time. Here is exactly what we promise."
      />

      <div className="space-y-6">
        {policies.map(({ icon: Icon, title, points, note }) => (
          <section
            key={title}
            className="bg-white border border-brand-primary/10 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row gap-5"
          >
            <span className="w-14 h-14 rounded-full bg-brand-sage text-brand-primary border border-brand-accent/40 flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6" />
            </span>

            <div className="flex-1">
              <h3 className="font-serif text-3xl font-semibold text-brand-primary">{title}</h3>
              <ul className="mt-4 space-y-3">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
                    <span className="w-1.5 h-1.5 rotate-45 bg-brand-accent shrink-0 mt-2.5" />
                    {point}
                  </li>
                ))}
              </ul>
              {note && (
                <p className="mt-4 flex items-start gap-2 text-xs text-zinc-500 bg-brand-light border border-brand-accent/30 rounded-xl px-3 py-2.5">
                  <Info className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                  {note}
                </p>
              )}
            </div>
          </section>
        ))}
      </div>

      <p className="text-center text-sm text-zinc-500 mt-10">
        Questions about an order? Message us on WhatsApp at{' '}
        <a href="https://wa.me/8801522123642" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-primary underline decoration-brand-accent">
          01522123642
        </a>
        .
      </p>
    </div>
  );
}
