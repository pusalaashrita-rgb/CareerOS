import { useEffect, useState } from 'react';
import { User, Save, CheckCircle2 } from 'lucide-react';
import { api, type Student } from '../lib/api';

interface ProfilePageProps {
  student: Student;
  onUpdated: (student: Student) => void;
}

export function ProfilePage({ student, onUpdated }: ProfilePageProps) {
  const [name, setName] = useState(student.name);
  const [educationLevel, setEducationLevel] = useState(student.education_level);
  const [interests, setInterests] = useState(student.interests);
  const [goals, setGoals] = useState(student.goals);
  const [saved, setSaved] = useState(false);
  const [labCount, setLabCount] = useState(0);

  useEffect(() => {
    api.getSubmissions(student.id).then((res) => setLabCount(res.submissions.length));
  }, [student.id]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const res = await api.updateStudent(student.id, {
      name,
      education_level: educationLevel,
      interests,
      goals,
    });
    onUpdated(res.student);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <User className="w-6 h-6 text-purple-600" />
          <span>My Profile</span>
        </h1>
        <p className="text-sm text-slate-600 mt-1">Manage your student profile and view your journey summary.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200">
          <div className="text-xs text-slate-500 uppercase">Selected Career</div>
          <div className="font-bold text-slate-900 mt-1">{student.selected_career || 'Not selected yet'}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200">
          <div className="text-xs text-slate-500 uppercase">Lab Challenges Completed</div>
          <div className="font-bold text-slate-900 mt-1">{labCount}</div>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Education Level</label>
          <input
            type="text"
            required
            value={educationLevel}
            onChange={(e) => setEducationLevel(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Interests</label>
          <input
            type="text"
            required
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Career Goals</label>
          <textarea
            rows={3}
            required
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-purple-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
          {saved && (
            <span className="text-sm text-emerald-700 font-medium inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              Saved!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
