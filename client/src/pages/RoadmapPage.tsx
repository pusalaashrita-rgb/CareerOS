import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Map, CheckCircle2, Circle, Sparkles, Loader2 } from 'lucide-react';
import { api, type Student, type RoadmapStage } from '../lib/api';

interface RoadmapPageProps {
  student: Student;
}

export function RoadmapPage({ student }: RoadmapPageProps) {
  const [careerTitle, setCareerTitle] = useState(student.selected_career || '');
  const [stages, setStages] = useState<RoadmapStage[]>([]);
  const [isSampleMode, setIsSampleMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getRoadmap(student.id)
      .then((res) => {
        if (res.roadmap) {
          setCareerTitle(res.roadmap.career_title);
          setStages(res.roadmap.stages);
          setIsSampleMode(res.roadmap.isSampleMode);
        }
      })
      .finally(() => setLoading(false));
  }, [student.id]);

  async function handleToggle(taskId: string, current: boolean) {
    const res = await api.toggleTask(student.id, taskId, !current);
    setStages(res.roadmap.stages);
  }

  const allTasks = stages.flatMap((s) => s.tasks);
  const completedCount = allTasks.filter((t) => t.completed).length;
  const pct = allTasks.length > 0 ? Math.round((completedCount / allTasks.length) * 100) : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-500 gap-2">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span>Loading your roadmap...</span>
      </div>
    );
  }

  if (stages.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-4">
        <Map className="w-10 h-10 text-purple-600 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">No Career Roadmap Yet</h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Complete the career discovery assessment and select a career to generate your personalised
          step-by-step roadmap.
        </p>
        <Link
          to="/discover"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-semibold"
        >
          <Sparkles className="w-4 h-4" />
          <span>Discover Careers</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{careerTitle} Roadmap</h1>
            <p className="text-sm text-slate-600">
              {completedCount} of {allTasks.length} tasks completed ({pct}%)
            </p>
          </div>
          {isSampleMode && (
            <span className="text-xs px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-medium self-start">
              Sample / Offline Mode
            </span>
          )}
        </div>
        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-purple-600 to-indigo-600 h-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="space-y-4">
        {stages.map((stage) => (
          <div key={stage.stageNumber} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 font-bold text-sm flex items-center justify-center">
                  {stage.stageNumber}
                </span>
                <div>
                  <h2 className="font-bold text-lg text-slate-900">{stage.title}</h2>
                  <p className="text-xs text-slate-500">{stage.description}</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                {stage.level}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-50">
                <div className="font-semibold text-slate-700 mb-1">Skills to Learn</div>
                <div className="flex flex-wrap gap-1.5">
                  {stage.skillsToLearn.map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <div className="font-semibold text-slate-700 mb-1">Suggested Projects</div>
                <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                  {stage.suggestedProjects.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              {stage.tasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => handleToggle(task.id, task.completed)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left text-sm transition-all ${
                    task.completed
                      ? 'bg-emerald-50/70 border-emerald-200 text-slate-500 line-through'
                      : 'bg-white border-slate-200 hover:border-purple-300 text-slate-800'
                  }`}
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                  )}
                  <span>{task.title}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
