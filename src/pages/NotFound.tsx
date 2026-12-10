import { ArrowRight, Home, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Seo } from '../components/ui/Seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" noIndex />
      <Container className="py-24 text-center">
        <p className="font-display text-[clamp(4rem,12vw,8rem)] leading-none text-brass-soft">404</p>
        <h1 className="mt-2 text-[clamp(2rem,5vw,3.4rem)] leading-tight text-forest">
          This page has drifted away.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-ink-soft">
          The link may be old or mistyped. The collection is still here.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link to="/" className="btn btn-primary">
            <Home className="h-4 w-4" /> Home
          </Link>
          <Link to="/shop" className="btn btn-secondary">
            <Search className="h-4 w-4" /> Shop attars
          </Link>
          <Link to="/faq" className="btn btn-ghost">
            Read the FAQ <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </>
  );
}
