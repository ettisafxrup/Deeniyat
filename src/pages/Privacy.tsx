import { Container } from '../components/ui/Container';
import { Seo } from '../components/ui/Seo';
import { SITE } from '../data/site';

const sections = [
  {
    title: 'What we collect',
    body: [
      'When you place an order we collect your name, mobile number, WhatsApp number (if different), delivery address, delivery area, payment method and any order note you add.',
      'For bKash orders we also collect the sender number and TrxID so we can verify the payment.',
      'We do not create an account for you, and we do not ask for a password.',
    ],
  },
  {
    title: 'Why we use it',
    body: [
      'Only to pack, deliver and confirm your order, to verify a bKash payment, and to handle a replacement or return.',
      'We may contact you on WhatsApp or by phone about the order you placed. We do not send marketing messages without your permission.',
    ],
  },
  {
    title: 'Where it is stored',
    body: [
      'Orders are submitted to a private Google Sheet controlled by Deeniyat. Access is limited to the people who pack and deliver orders.',
      'The site is hosted on Vercel. Like most websites, the hosting provider may keep standard technical logs such as IP address and browser type for security and reliability.',
      'Your cart and your most recent order summary are stored in your own browser (localStorage and sessionStorage). They are not sent anywhere until you submit an order.',
    ],
  },
  {
    title: 'How long we keep it',
    body: [
      'Order records are kept for as long as needed to run the business, handle returns and meet accounting needs. You can ask us to delete your order details when there is no open order or dispute.',
    ],
  },
  {
    title: 'Sharing',
    body: [
      'We share only what is necessary with the delivery service that carries your parcel. We do not sell your data or share it for advertising.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can ask us what order details we hold, ask for a correction, or ask us to delete them. Message us on WhatsApp and we will help.',
    ],
  },
  {
    title: 'Cookies and analytics',
    body: [
      'The site does not use advertising cookies. It stores your cart in your browser so it survives a refresh. If we add privacy-friendly analytics later, this page will be updated.',
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy"
        description="How Deeniyat handles the details you share when you place an order: what we collect, why, where it is stored and how to ask us to delete it."
        path="/privacy"
      />

      <Container className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">Privacy</p>
          <h1 className="mt-3 text-[clamp(2.4rem,5.5vw,4rem)] leading-[0.98] text-forest">
            Your details, handled with care.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            We collect the minimum needed to deliver an order. This page explains it in plain
            language. Last updated {new Date().getFullYear()}.
          </p>

          <div className="mt-10 space-y-8">
            {sections.map((section) => (
              <section key={section.title} className="border-t border-line pt-5">
                <h2 className="text-[24px] leading-tight text-forest">{section.title}</h2>
                <div className="mt-2 space-y-2 text-[14px] leading-relaxed text-ink-soft">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 border border-line bg-white p-5">
            <p className="text-[13px] font-semibold text-forest">Questions about your data?</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
              WhatsApp us on{' '}
              <a
                href={`https://wa.me/${SITE.whatsapp.intl}`}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-forest underline decoration-brass underline-offset-4"
              >
                {SITE.whatsapp.display}
              </a>{' '}
              and we will help.
            </p>
          </div>
        </div>
      </Container>
    </>
  );
}
