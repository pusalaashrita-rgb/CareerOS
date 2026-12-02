import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { api, type Student } from './lib/api';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { LearnPage } from './pages/LearnPage';
import { LabPage } from './pages/LabPage';
import { AgentPage } from './pages/AgentPage';
import { ProfilePage } from './pages/ProfilePage';

const STORAGE_KEY = 'career_compass_student_id';

export function App() {
  const [student, setStudent] = useState<Student | null>(null);
  const [geminiConfigured, setGeminiConfigured] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.health().then((h) => setGeminiConfigured(h.geminiConfigured)).catch(() => {});

    const savedId = localStorage.getItem(STORAGE_KEY);
    if (savedId) {
      api
        .getStudent(Number(savedId))
        .then((res) => setStudent(res.student))
        .catch(() => localStorage.removeItem(STORAGE_KEY))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  function handleStudentCreated(newStudent: Student) {
    localStorage.setItem(STORAGE_KEY, String(newStudent.id));
    setStudent(newStudent);
  }

  function handleCareerSelected(careerTitle: string) {
    if (student) {
      setStudent({ ...student, selected_career: careerTitle });
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600 text-sm">
        Loading Career Compass...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage student={student} />} />
        <Route path="/onboarding" element={<OnboardingPage onStudentCreated={handleStudentCreated} />} />

        <Route
          element={
            student ? (
              <Layout student={student} geminiConfigured={geminiConfigured} />
            ) : (
              <Navigate to="/onboarding" replace />
            )
          }
        >
          <Route path="/dashboard" element={student ? <DashboardPage student={student} /> : null} />
          <Route
            path="/discover"
            element={student ? <DiscoverPage student={student} onCareerSelected={handleCareerSelected} /> : null}
          />
          <Route path="/roadmap" element={student ? <RoadmapPage student={student} /> : null} />
          <Route path="/learn" element={student ? <LearnPage student={student} /> : null} />
          <Route path="/lab" element={student ? <LabPage student={student} /> : null} />
          <Route path="/agent" element={student ? <AgentPage student={student} /> : null} />
          <Route
            path="/profile"
            element={student ? <ProfilePage student={student} onUpdated={setStudent} /> : null}
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
