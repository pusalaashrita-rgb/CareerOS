import { useEffect, useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { api, type Student, type LearningResource } from '../lib/api';

interface LearnPageProps {
  student: Student;
}

export function LearnPage({ student }: LearnPageProps) {
  const [resources, setResources] = useState<LearningResource[]>([]);
  const [filter, setFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');

  useEffect(() => {
    api.getResources(student.selected_career || '').then((res) => setResources(res.resources));
  }, [student.selected_career]);

  const filtered = filter === 'All' ? resources : resources.filter((r) => r.stageLevel === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-purple-600" />
            <span>Learn & Upskill</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Verified documentation, courses, and interactive guides
            {student.selected_career ? ` for ${student.selected_career}` : ''}.
          </p>
        </div>

        <div className="flex gap-1.5 bg-white p-1 rounded-xl border border-slate-200 self-start">
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilter(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                filter === lvl ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((res) => (
          <a
            key={res.url}
            href={res.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-purple-300 shadow-sm transition-all flex flex-col justify-between space-y-3 group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700">
                  {res.stageLevel} • {res.type}
                </span>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
              </div>
              <h2 className="font-bold text-slate-900 group-hover:text-purple-700">{res.title}</h2>
              <p className="text-sm text-slate-600">{res.description}</p>
            </div>
            <div className="text-xs text-slate-500 font-medium">Provider: {res.provider}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
