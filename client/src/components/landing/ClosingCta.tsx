import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Wordmark } from './SiteHeader';

interface ClosingCtaProps {
  href: string;
  label: string;
}

export function ClosingCta({ href, label }: ClosingCtaProps) {
  return (
    <>
      <section className="bg-sun">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-20 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl font-display text-4xl font-extrabold leading-tight tracking-tight text-ink text-balance sm:text-5xl">
            Your dream career is out there. Let&apos;s go find it.
          </h2>
          <Link
            to={href}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-paper transition-colors hover:bg-ink-soft"
          >
            {label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <footer className="bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <Wordmark />
          <p className="text-sm text-paper/60">
            Discover your path. Experience your future. Build your career.
          </p>
        </div>
      </footer>
    </>
  );
}
