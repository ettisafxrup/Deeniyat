import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Accordion } from '../components/ui/Accordion';
import { Container } from '../components/ui/Container';
import { Seo } from '../components/ui/Seo';
import { FAQ, SITE } from '../data/site';
import { whatsappContactLink } from '../features/order/message';

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function Faq() {
  return (
    <>
      <Seo
        title="Frequently asked questions"
        description="Answers about alcohol-free attar, sizes, delivery charges, bKash, returns, 30ml requests and ordering without an account."
        path="/faq"
        jsonLd={faqJsonLd}
      />

      <section className="border-b border-line bg-paper-2/40">
        <Container className="py-10 sm:py-14">
          <p className="eyebrow">Good to know</p>
          <h1 className="mt-3 max-w-[18ch] text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.95] text-forest">
            Questions, answered.
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            Everything about the oils, the bottles, delivery and paying. If your question is not
            here, message us on WhatsApp.
          </p>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
        <Accordion
          defaultValue="faq-0"
          items={FAQ.map((item, index) => ({
            value: `faq-${index}`,
            title: item.question,
            content: <p>{item.answer}</p>,
          }))}
        />

        <aside className="h-fit border border-line bg-white p-5 lg:sticky lg:top-28">
          <p className="eyebrow">Still unsure?</p>
          <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
            Tell us what you like — fresh, sweet, woody or traditional — and we will suggest a scent
            within your budget.
          </p>
          <a
            href={whatsappContactLink('আসসালামু আলাইকুম, আমি একটি আতর সম্পর্কে পরামর্শ চাই।')}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary mt-4 w-full"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp {SITE.whatsapp.display}
          </a>
          <Link to="/shop" className="link-arrow mt-4 justify-center">
            Browse attars <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </Container>
    </>
  );
}
