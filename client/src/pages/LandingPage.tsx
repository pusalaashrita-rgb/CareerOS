import type { Student } from '../lib/api';
import { SiteHeader } from '../components/landing/SiteHeader';
import { Hero } from '../components/landing/Hero';
import { Journey } from '../components/landing/Journey';
import { LabSpotlight } from '../components/landing/LabSpotlight';
import { Faq } from '../components/landing/Faq';
import { ClosingCta } from '../components/landing/ClosingCta';

interface LandingPageProps {
  student: Student | null;
}

export function LandingPage({ student }: LandingPageProps) {
  const ctaHref = student ? '/dashboard' : '/onboarding';

  return (
    <div className="min-h-screen bg-paper">
      <div className="bg-ink">
        <SiteHeader ctaHref={ctaHref} ctaLabel={student ? 'Dashboard' : 'Get started'} />
        <main>
          <Hero primaryHref={ctaHref} primaryLabel={student ? 'Continue your journey' : 'Start discovering, free'} />
        </main>
      </div>
      <Journey />
      <LabSpotlight />
      <Faq />
      <ClosingCta href={ctaHref} label={student ? 'Continue your journey' : 'Start discovering'} />
    </div>
  );
}
