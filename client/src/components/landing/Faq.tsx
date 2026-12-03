import { Plus } from 'lucide-react';

const FAQS = [
  {
    q: 'Who is discover2dream for?',
    a: 'Students in high school or college who are unsure what to pursue, plus anyone thinking about a career switch and wanting a structured way to explore.',
  },
  {
    q: 'Is it free to use?',
    a: 'Yes. Creating a profile, taking the discovery assessment, trying Lab challenges and building your roadmap are all free.',
  },
  {
    q: 'How are my career matches chosen?',
    a: 'Your answers about interests, strengths and working style are analysed by AI to suggest three careers, each with a fit score and a plain-language explanation of why it suits you.',
  },
  {
    q: 'What if I change my mind?',
    a: 'That is the point. Retake the assessment, try a different career in the Lab, or switch your selected path at any time and your roadmap updates with you.',
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-paper pb-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted">FAQ</p>
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ink text-balance">
            Questions, answered.
          </h2>
        </div>
        <div className="flex flex-col lg:col-span-2">
          {FAQS.map((item) => (
            <details key={item.q} className="group border-b border-ink/10 py-6 first:pt-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-bold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
