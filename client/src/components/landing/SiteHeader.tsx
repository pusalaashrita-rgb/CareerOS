import { Link } from 'react-router-dom';

interface SiteHeaderProps {
  ctaHref: string;
  ctaLabel: string;
}

export function Wordmark({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <span
      className={`font-display text-xl font-bold tracking-tight ${tone === 'light' ? 'text-paper' : 'text-ink'}`}
    >
      discover
      <span className="mx-0.5 inline-flex h-7 w-7 -rotate-6 items-center justify-center rounded-lg bg-sun text-ink">
        2
      </span>
      dream
    </span>
  );
}

const NAV = [
  { href: '#journey', label: 'How it works' },
  { href: '#lab', label: 'Try-Out Lab' },
  { href: '#faq', label: 'FAQ' },
];

export function SiteHeader({ ctaHref, ctaLabel }: SiteHeaderProps) {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <Link to="/" aria-label="discover2dream home">
        <Wordmark />
      </Link>
      <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
        {NAV.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-sm font-medium text-paper/70 transition-colors hover:text-paper"
          >
            {item.label}
          </a>
        ))}
      </nav>
      <Link
        to={ctaHref}
        className="rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sun"
      >
        {ctaLabel}
      </Link>
    </header>
  );
}
