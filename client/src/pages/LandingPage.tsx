import { Link } from 'react-router-dom';
import { Compass, Sparkles, FlaskConical, Map, Bot, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Student } from '../lib/api';

interface LandingPageProps {
  student: Student | null;
}

export function LandingPage({ student }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-white">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg">
            <Compass className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">Career Compass</span>
        </div>
        <div className="flex items-center gap-4">
          {student ? (
            <Link
              to="/dashboard"
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-semibold transition-colors"
            >
              Go to Dashboard
            </Link>
          ) : (
            <Link
              to="/onboarding"
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-semibold transition-colors"
            >
              Get Started
            </Link>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-12 pb-24">
        <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover Your Path. Experience Your Future. Build Your Career.</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Your Future. Your Skills. Your Career.{' '}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">
              All Connected.
            </span>
          </h1>

          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Overcome career confusion with personalised AI guidance. Discover tailored career paths,
            try real professions in our interactive Try-Out Lab, and follow a step-by-step roadmap
            built around your goals.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={student ? '/dashboard' : '/onboarding'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 font-semibold text-white shadow-lg shadow-purple-900/40 transition-all"
            >
              <span>{student ? 'Continue Your Journey' : 'Get Started Free'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/lab"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-white transition-all"
            >
              <FlaskConical className="w-4 h-4 text-purple-300" />
              <span>Explore Career Try-Out Lab</span>
            </Link>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Sparkles,
              title: 'Discover Your Career',
              desc: 'Answer questions about your interests, strengths, and style to get 3 personalised AI career matches.',
            },
            {
              icon: FlaskConical,
              title: 'Career Try-Out Lab',
              desc: 'Don’t just choose a career—experience it first with hands-on mini challenges and AI feedback.',
            },
            {
              icon: Map,
              title: 'Personal Roadmap',
              desc: 'Follow Beginner, Intermediate, and Advanced stages with milestones, projects, and progress tracking.',
            },
            {
              icon: Bot,
              title: 'AI Career Agent',
              desc: 'Your personal AI companion that knows your progress and guides what to learn next.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-purple-600/25 border border-purple-400/30 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-purple-300" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-purple-500/20 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">One Connected Career Journey</h2>
            <p className="text-slate-300 text-sm max-w-xl">
              Every module—from your initial profile and discovery assessment to your Try-Out Lab
              reports and roadmap tasks—works together seamlessly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-purple-200">
            {['Personalised AI', 'Hands-On Challenges', 'Verified Resources', 'Progress Tracking'].map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
