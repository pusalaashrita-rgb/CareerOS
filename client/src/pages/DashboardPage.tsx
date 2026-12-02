import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Map, FlaskConical, Bot, ArrowRight, CheckCircle2 } from 'lucide-react';
import { api, type Student, type CareerRecommendation, type RoadmapStage } from '../lib/api';

interface DashboardPageProps {
  student: Student;
}

export function DashboardPage({ student }: DashboardPageProps) {
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [stages, setStages] = useState<RoadmapStage[]>([]);
  const [labCount, setLabCount] = useState(0);

  useEffect(() => {
    api.getAssessment(student.id).then((res) => {
      if (res.assessment) setRecommendations(res.assessment.recommendations);
    }).catch(() => {});

    api.getRoadmap(student.id).then((res) => {
      if (res.roadmap) setStages(res.roadmap.stages);
    }).catch(() => {});

    api.getSubmissions(student.id).then((res) => {
      setLabCount(res.submissions.length);
    }).catch(() => {});
  }, [student.id]);

  const allTasks = stages.flatMap((s) => s.tasks);
  const completedTasks = allTasks.filter((t) => t.completed).length;
  const progressPct = allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-purple-300 text-sm font-medium">Welcome back, {student.name}</p>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1">
              {student.selected_career
                ? `Your Path: ${student.selected_career}`
                : 'Ready to Discover Your Career Path?'}
            </h1>
            <p className="text-slate-300 text-sm mt-2 max-w-xl">{student.goals}</p>
          </div>
          <Link
            to={student.selected_career ? '/roadmap' : '/discover'}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 font-semibold text-sm shrink-0 transition-colors"
          >
            <span>{student.selected_career ? 'Open My Roadmap' : 'Take Discovery Assessment'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase">Selected Career</div>
          <div className="text-lg font-bold text-slate-900 mt-1">
            {student.selected_career || 'Not selected yet'}
          </div>
          <Link to="/discover" className="text-xs text-purple-600 hover:underline mt-2 inline-block">
            {student.selected_career ? 'Explore other options' : 'Discover careers →'}
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase">Roadmap Progress</div>
          <div className="text-lg font-bold text-slate-900 mt-1">
            {progressPct}% ({completedTasks}/{allTasks.length} tasks)
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-purple-600 to-indigo-600 h-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase">Try-Out Lab Challenges</div>
          <div className="text-lg font-bold text-slate-900 mt-1">{labCount} Completed</div>
          <Link to="/lab" className="text-xs text-purple-600 hover:underline mt-2 inline-block">
            Try a new profession →
          </Link>
        </div>
      </div>

      {recommendations.length > 0 && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <span>Your Top Career Matches</span>
            </h2>
            <Link to="/discover" className="text-sm text-purple-600 hover:underline font-medium">
              View full comparison
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendations.map((rec) => (
              <div key={rec.title} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">{rec.title}</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                    {rec.matchScore}% match
                  </span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2">{rec.summary}</p>
                {student.selected_career === rec.title && (
                  <div className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Selected</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          to="/lab"
          className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-purple-300 shadow-sm transition-all flex items-start gap-4"
        >
          <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Career Try-Out Lab</h3>
            <p className="text-sm text-slate-600 mt-1">
              Test-drive Software Development, UI/UX Design, Data Analysis, Digital Marketing, or Business Analysis.
            </p>
          </div>
        </Link>

        <Link
          to="/agent"
          className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-purple-300 shadow-sm transition-all flex items-start gap-4"
        >
          <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Ask AI Career Agent</h3>
            <p className="text-sm text-slate-600 mt-1">
              Get personalised advice, weekly learning goals, and concept explanations tailored to your progress.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
