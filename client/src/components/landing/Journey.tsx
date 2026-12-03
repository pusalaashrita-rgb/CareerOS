import { Compass, FlaskConical, Map, Star } from 'lucide-react';

const STAGES = [
  {
    icon: Compass,
    label: 'Discover',
    title: 'Find what fits you',
    desc: 'A short assessment about your interests, strengths and style gives you three personalised career matches, with reasons.',
  },
  {
    icon: FlaskConical,
    label: 'Try',
    title: 'Test-drive the job',
    desc: 'Take on bite-sized, real-world challenges from each profession and get honest AI feedback on how you did.',
  },
  {
    icon: Map,
    label: 'Plan',
    title: 'Get your roadmap',
    desc: 'Beginner, intermediate and advanced stages with milestones, projects and hand-picked resources.',
  },
  {
    icon: Star,
    label: 'Dream',
    title: 'Build toward it',
    desc: 'Track progress and lean on your AI career agent whenever you are stuck on what to learn next.',
  },
];

export function Journey() {
  return (
    <section id="journey" className="bg-paper py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted">How it works</p>
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ink text-balance sm:text-5xl">
            Four steps from a blank page to a career you chose on purpose.
          </h2>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-6 top-6 hidden h-1 w-[calc(100%-3rem)] rounded-full bg-gradient-to-r from-ink/15 via-ink/15 to-sun md:block"
          />
        <ol className="relative grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
          {STAGES.map((stage, i) => {
            const isLast = i === STAGES.length - 1;
            return (
              <li key={stage.label} className="relative flex flex-col gap-5">
                <div
                  className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${
                    isLast ? 'bg-sun text-ink' : 'bg-ink text-paper'
                  }`}
                >
                  <stage.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                    Step {i + 1} &middot; {stage.label}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-ink">{stage.title}</h3>
                  <p className="leading-relaxed text-muted">{stage.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
        </div>
      </div>
    </section>
  );
}
