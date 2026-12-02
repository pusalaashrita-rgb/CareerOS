import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { api, type Student, type CareerRecommendation } from '../lib/api';

interface DiscoverPageProps {
  student: Student;
  onCareerSelected: (careerTitle: string) => void;
}

export function DiscoverPage({ student, onCareerSelected }: DiscoverPageProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    interests: student.interests || '',
    favouriteSubjects: '',
    strengths: '',
    technicalSkills: '',
    nonTechnicalSkills: '',
    workingStyle: 'Collaborative team environment',
    careerGoals: student.goals || '',
  });
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [isSampleMode, setIsSampleMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selecting, setSelecting] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getAssessment(student.id).then((res) => {
      if (res.assessment) {
        setRecommendations(res.assessment.recommendations);
        setIsSampleMode(res.assessment.isSampleMode);
      }
    }).catch(() => {});
  }, [student.id]);

  const questions = [
    {
      key: 'interests' as const,
      label: 'What are your main interests and hobbies?',
      placeholder: 'e.g. Building websites, sketching interfaces, analysing sports stats, writing',
    },
    {
      key: 'favouriteSubjects' as const,
      label: 'Which school or college subjects do you enjoy most?',
      placeholder: 'e.g. Computer Science, Mathematics, Psychology, Design, Economics',
    },
    {
      key: 'strengths' as const,
      label: 'What are your strongest natural abilities?',
      placeholder: 'e.g. Logical problem-solving, visual creativity, explaining ideas clearly',
    },
    {
      key: 'technicalSkills' as const,
      label: 'What technical skills do you currently have (even beginner)?',
      placeholder: 'e.g. Basic HTML/CSS, Excel, Python, Canva, or none yet',
    },
    {
      key: 'nonTechnicalSkills' as const,
      label: 'What non-technical / soft skills are you good at?',
      placeholder: 'e.g. Communication, teamwork, time management, empathy',
    },
    {
      key: 'workingStyle' as const,
      label: 'What is your preferred working style?',
      type: 'select',
      options: [
        'Collaborative team environment',
        'Independent deep-focus work',
        'Mix of independent & team work',
        'Client-facing / people-oriented',
      ],
    },
    {
      key: 'careerGoals' as const,
      label: 'What are your personal career goals?',
      placeholder: 'e.g. Land a remote tech internship, build creative products, solve real-world problems',
    },
  ];

  async function handleAnalyze() {
    setError('');
    setLoading(true);
    try {
      const res = await api.submitAssessment(student.id, answers);
      setRecommendations(res.assessment.recommendations);
      setIsSampleMode(res.assessment.isSampleMode);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyse assessment');
    } finally {
      setLoading(false);
    }
  }

  async function handleSelectCareer(careerTitle: string) {
    setSelecting(careerTitle);
    try {
      await api.generateRoadmap(student.id, careerTitle);
      onCareerSelected(careerTitle);
      navigate('/roadmap');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate roadmap');
    } finally {
      setSelecting(null);
    }
  }

  const currentQ = questions[step];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <span>Discover Your Career</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Answer a few questions so Career Compass AI can recommend 3 personalised career paths.
          </p>
        </div>
        {isSampleMode && recommendations.length > 0 && (
          <span className="text-xs px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-medium self-start">
            Sample / Offline Mode (no GEMINI_API_KEY)
          </span>
        )}
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>
      )}

      {/* Assessment Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500">
          <span>Question {step + 1} of {questions.length}</span>
          <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
        </div>
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-purple-600 to-indigo-600 h-full transition-all duration-300"
            style={{ width: `${((step + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-base font-semibold text-slate-900">{currentQ.label}</label>
          {currentQ.type === 'select' ? (
            <select
              value={answers[currentQ.key]}
              onChange={(e) => setAnswers({ ...answers, [currentQ.key]: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {currentQ.options?.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          ) : (
            <textarea
              rows={3}
              value={answers[currentQ.key]}
              onChange={(e) => setAnswers({ ...answers, [currentQ.key]: e.target.value })}
              placeholder={currentQ.placeholder}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          )}
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
            className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            Previous
          </button>

          {step < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
            >
              Next Question
            </button>
          ) : (
            <button
              type="button"
              disabled={loading}
              onClick={handleAnalyze}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-semibold flex items-center gap-2 disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{loading ? 'Analysing...' : 'Get My 3 Career Recommendations'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-6 animate-fade-in">
          <h2 className="text-xl font-bold text-slate-900">Your Personalised Career Recommendations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {recommendations.map((rec) => (
              <div
                key={rec.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{rec.title}</h3>
                    <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold shrink-0">
                      {rec.matchScore}% Match
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{rec.summary}</p>
                  <div className="p-3 rounded-xl bg-purple-50 border border-purple-100 text-xs text-purple-900">
                    <span className="font-semibold">Why it matches you: </span>
                    {rec.whyItMatches}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-700 uppercase mb-1.5">Required Skills</div>
                    <div className="flex flex-wrap gap-1.5">
                      {rec.requiredSkills.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-700 uppercase mb-1">Learning Path</div>
                    <ol className="text-xs text-slate-600 list-decimal list-inside space-y-0.5">
                      {rec.learningPath.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={selecting === rec.title}
                  onClick={() => handleSelectCareer(rec.title)}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-purple-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                >
                  {selecting === rec.title ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : student.selected_career === rec.title ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                  <span>
                    {selecting === rec.title
                      ? 'Building Roadmap...'
                      : student.selected_career === rec.title
                      ? 'Selected — View Roadmap'
                      : 'Select This Career'}
                  </span>
                </button>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm overflow-x-auto">
            <h3 className="font-bold text-slate-900 mb-3">Career Comparison</h3>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-4">Career</th>
                  <th className="py-2 pr-4">Match</th>
                  <th className="py-2 pr-4">Work Environment</th>
                  <th className="py-2">Growth Outlook</th>
                </tr>
              </thead>
              <tbody>
                {recommendations.map((rec) => (
                  <tr key={rec.title} className="border-b border-slate-100 last:border-0">
                    <td className="py-3 pr-4 font-semibold text-slate-900">{rec.title}</td>
                    <td className="py-3 pr-4 text-purple-700 font-bold">{rec.matchScore}%</td>
                    <td className="py-3 pr-4 text-slate-600">{rec.workEnvironment}</td>
                    <td className="py-3 text-slate-600">{rec.growthOutlook}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
