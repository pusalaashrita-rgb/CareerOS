import { useEffect, useState } from 'react';
import { FlaskConical, Send, Loader2, CheckCircle2, Info, ExternalLink } from 'lucide-react';
import { api, type Student, type LabChallenge, type LabReport } from '../lib/api';

interface LabPageProps {
  student: Student;
}

export function LabPage({ student }: LabPageProps) {
  const [challenges, setChallenges] = useState<LabChallenge[]>([]);
  const [selected, setSelected] = useState<LabChallenge | null>(null);
  const [submissionText, setSubmissionText] = useState('');
  const [report, setReport] = useState<LabReport | null>(null);
  const [isSampleMode, setIsSampleMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getChallenges().then((res) => {
      setChallenges(res.challenges);
      if (res.challenges.length > 0) setSelected(res.challenges[0]);
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setError('');
    setLoading(true);
    try {
      const res = await api.submitChallenge(student.id, selected.id, submissionText);
      setReport(res.submission.report);
      setIsSampleMode(res.submission.isSampleMode);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to evaluate submission');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <FlaskConical className="w-6 h-6 text-purple-600" />
          <span>Career Try-Out Lab</span>
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Don’t just choose a career—experience it before you choose it. Pick a profession and try a mini-challenge.
        </p>
      </div>

      <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-900 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <span>
          <strong>Exploratory Activity:</strong> These challenges are hands-on learning activities to help you
          understand different professions—not scientifically validated aptitude tests.
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {challenges.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setSelected(c);
              setReport(null);
              setSubmissionText('');
              setError('');
            }}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              selected?.id === c.id
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-purple-300'
            }`}
          >
            {c.category}
          </button>
        ))}
      </div>

      {selected && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div>
            <div className="text-xs font-semibold uppercase text-purple-600">{selected.category}</div>
            <h2 className="text-xl font-bold text-slate-900 mt-1">{selected.title}</h2>
            <p className="text-sm text-slate-600 mt-2">{selected.professionIntro}</p>
            <p className="text-xs text-slate-500 mt-1">
              <strong>What this involves:</strong> {selected.challengeInvolves}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800">
            <strong>Your Mini-Task:</strong> {selected.prompt}
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              rows={5}
              required
              value={submissionText}
              onChange={(e) => setSubmissionText(e.target.value)}
              placeholder={selected.placeholder}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-purple-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{loading ? 'Generating Exploration Report...' : 'Submit & Get AI Feedback'}</span>
            </button>
          </form>
        </div>
      )}

      {report && (
        <div className="bg-white rounded-2xl p-6 border border-purple-200 shadow-sm space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Career Exploration Report</span>
            </h3>
            {isSampleMode && (
              <span className="text-xs px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-medium">
                Sample / Offline Mode
              </span>
            )}
          </div>

          <div className="text-sm text-slate-700">
            <strong>Challenge Completed:</strong> {report.challengeCompleted}
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 text-sm text-slate-700">
            <strong>Your Approach:</strong> {report.studentApproach}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
              <div className="font-bold text-emerald-900 mb-1.5">Strengths Demonstrated</div>
              <ul className="list-disc list-inside text-emerald-800 space-y-1">
                {report.strengthsDemonstrated.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
              <div className="font-bold text-amber-900 mb-1.5">Areas to Improve</div>
              <ul className="list-disc list-inside text-amber-800 space-y-1">
                {report.areasToImprove.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-bold text-slate-900 mb-1">Suggested Next Steps</div>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              {report.suggestedNextSteps.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>

          {report.relatedResources.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {report.relatedResources.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 text-purple-700 text-xs font-semibold hover:bg-purple-100"
                >
                  <span>{r.title}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
