import { Bot, CheckCircle2, Clock } from 'lucide-react';

const POINTS = [
  'Real tasks pulled from the day-to-day of each profession',
  'Instant AI feedback on what you did well and what to work on',
  'Results feed straight into your matches and roadmap',
];

export function LabSpotlight() {
  return (
    <section id="lab" className="bg-paper pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 rounded-3xl bg-ink p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-sun">Career Try-Out Lab</p>
            <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-paper text-balance">
              {"Don't just pick a career. Try it on first."}
            </h2>
            <p className="leading-relaxed text-paper/70 text-pretty">
              Reading job descriptions only gets you so far. In the Lab you step into the role for
              fifteen minutes and find out whether the work actually lights you up.
            </p>
            <ul className="flex flex-col gap-3">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-paper">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-ink-soft p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-paper/50">
                  UX Designer &middot; Challenge
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-paper/60">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  15 min
                </span>
              </div>
              <p className="mt-4 font-display text-xl font-bold leading-snug text-paper">
                A bus app has a 40% drop-off on the ticket screen. Sketch three ideas to fix it.
              </p>
            </div>

            <div className="ml-6 rounded-2xl bg-paper p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun text-ink">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold text-ink">AI feedback</p>
              </div>
              <p className="mt-3 leading-relaxed text-muted">
                Great instinct cutting the steps from five to two. Next time, explain who you
                designed for &mdash; that is what real design reviews ask first.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
