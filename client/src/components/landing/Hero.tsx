import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical } from 'lucide-react';

interface HeroProps {
  primaryHref: string;
  primaryLabel: string;
}

const MATCHES = [
  { title: 'UX Designer', fit: 92, why: 'Visual thinker, loves solving people problems' },
  { title: 'Data Analyst', fit: 84, why: 'Strong with patterns and puzzles' },
  { title: 'Product Manager', fit: 78, why: 'Natural organiser, enjoys leading groups' },
];

export function Hero({ primaryHref, primaryLabel }: HeroProps) {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 pb-24 pt-10 lg:grid-cols-2 lg:pt-16">
      <div className="flex flex-col gap-8">
        <p className="rise-in text-sm font-medium uppercase tracking-widest text-sun">
          AI career guidance for students
        </p>
        <h1
          className="rise-in font-display text-5xl font-extrabold leading-none tracking-tight text-paper text-balance sm:text-6xl lg:text-7xl"
          style={{ animationDelay: '80ms' }}
        >
          Not sure what you want to be?{' '}
          <span className="text-sun">Good. Start here.</span>
        </h1>
        <p
          className="rise-in max-w-lg text-lg leading-relaxed text-paper/70 text-pretty"
          style={{ animationDelay: '160ms' }}
        >
          discover2dream turns career confusion into a clear plan. Find careers that fit who you are,
          test-drive them with real challenges, and follow a roadmap built just for you.
        </p>
        <div
          className="rise-in flex flex-col gap-3 sm:flex-row"
          style={{ animationDelay: '240ms' }}
        >
          <Link
            to={primaryHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-sun px-7 py-4 font-semibold text-ink transition-colors hover:bg-sun-deep"
          >
            {primaryLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href="#lab"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/20 px-7 py-4 font-semibold text-paper transition-colors hover:border-paper/50"
          >
            <FlaskConical className="h-4 w-4 text-sun" aria-hidden="true" />
            See the Try-Out Lab
          </a>
        </div>
      </div>

      <div className="rise-in relative" style={{ animationDelay: '320ms' }}>
        <div className="rotate-1 rounded-3xl bg-paper p-6 shadow-2xl shadow-black/40 sm:p-8">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">Your top matches</p>
            <span className="rounded-full bg-mint/15 px-3 py-1 text-xs font-semibold text-mint">
              Assessment complete
            </span>
          </div>
          <ul className="mt-6 flex flex-col gap-4">
            {MATCHES.map((match, i) => (
              <li
                key={match.title}
                className={`flex flex-col gap-3 rounded-2xl p-4 ${i === 0 ? 'bg-ink text-paper' : 'bg-ink/5 text-ink'}`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-display text-lg font-bold">{match.title}</p>
                  <p className={`font-display text-2xl font-extrabold ${i === 0 ? 'text-sun' : 'text-ink'}`}>
                    {match.fit}%
                  </p>
                </div>
                <div
                  className={`h-1.5 w-full overflow-hidden rounded-full ${i === 0 ? 'bg-paper/15' : 'bg-ink/10'}`}
                  role="progressbar"
                  aria-valuenow={match.fit}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${match.title} fit`}
                >
                  <div
                    className={`h-full rounded-full ${i === 0 ? 'bg-sun' : 'bg-muted'}`}
                    style={{ width: `${match.fit}%` }}
                  />
                </div>
                <p className={`text-sm ${i === 0 ? 'text-paper/70' : 'text-muted'}`}>{match.why}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
