import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Compass,
  LayoutDashboard,
  Sparkles,
  Map,
  BookOpen,
  FlaskConical,
  Bot,
  User,
  Menu,
  X,
} from 'lucide-react';
import type { Student } from '../lib/api';

interface LayoutProps {
  student: Student | null;
  geminiConfigured: boolean;
}

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/discover', label: 'Discover Careers', icon: Sparkles },
  { to: '/roadmap', label: 'My Roadmap', icon: Map },
  { to: '/learn', label: 'Learn & Upskill', icon: BookOpen },
  { to: '/lab', label: 'Career Try-Out Lab', icon: FlaskConical },
  { to: '/agent', label: 'AI Career Agent', icon: Bot },
  { to: '/profile', label: 'My Profile', icon: User },
];

export function Layout({ student, geminiConfigured }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-slate-900 text-white border-r border-slate-800">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg">
            <Compass className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="font-bold text-lg tracking-tight">Career Compass</div>
            <div className="text-xs text-purple-300">AI Career Companion</div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-3">
          <div
            className={`text-xs px-3 py-1.5 rounded-lg font-medium flex items-center justify-between ${
              geminiConfigured
                ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/60'
                : 'bg-amber-950/60 text-amber-300 border border-amber-800/60'
            }`}
          >
            <span>AI Mode</span>
            <span>{geminiConfigured ? 'Gemini Live' : 'Sample Mode'}</span>
          </div>

          {student && (
            <div className="bg-slate-800/70 rounded-xl p-3">
              <div className="text-sm font-semibold truncate">{student.name}</div>
              <div className="text-xs text-slate-400 truncate">
                {student.selected_career || student.education_level}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Header + Drawer */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-slate-900 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold">Career Compass</span>
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            className="p-2 rounded-lg hover:bg-slate-800"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {mobileOpen && (
          <div className="lg:hidden bg-slate-900 text-white px-4 pb-4 space-y-1 border-b border-slate-800">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
                    isActive ? 'bg-purple-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
