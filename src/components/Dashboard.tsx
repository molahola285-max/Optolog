import React from 'react';
import { OptometryCase, UserSettings, UserAccount } from '../types';
import {
  ClipboardList,
  Eye,
  FolderOpen,
  Settings,
  PlusCircle,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  User,
} from 'lucide-react';

interface DashboardProps {
  onNavigate: (tab: 'dashboard' | 'form' | 'contactLens' | 'cases' | 'settings') => void;
  onStartNewCase: () => void;
  savedCases: OptometryCase[];
  settings: UserSettings;
  onViewReport: (c: OptometryCase) => void;
  currentUser?: UserAccount | null;
  isAdmin?: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  onNavigate,
  onStartNewCase,
  savedCases,
  settings,
  onViewReport,
  currentUser,
  isAdmin,
}) => {
  const recentCases = savedCases.slice(0, 3);
  const displayName = currentUser?.name || (isAdmin ? 'System Administrator' : settings?.studentName || 'Student Optometrist');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-600 via-indigo-600 to-slate-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Optometry Primary Eye Care EMR
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {displayName}
          </h1>
          <p className="text-sm text-sky-100 font-medium leading-relaxed">
            Fast, structured mobile documentation for clinic sessions. Automatically converts abnormal findings and refractions into university-level clinical logbook write-ups.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onStartNewCase}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-sky-900 font-extrabold text-sm shadow-lg hover:bg-sky-50 transition-all active:scale-98"
            >
              <PlusCircle className="w-4 h-4 text-sky-600" /> New Examination
            </button>
            {settings?.supervisor && (
              <span className="text-xs text-sky-200/90 flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-300" /> Supervisor: {settings.supervisor}
              </span>
            )}
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-sky-400/20 blur-3xl pointer-events-none"></div>
      </div>

      {/* Main 4 Dashboard Action Buttons (Requested in Prompt) */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Main Examination Modules
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Button 1: Primary Eye Care */}
          <button
            onClick={() => onNavigate('form')}
            className="group p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-md hover:border-sky-400 dark:hover:border-sky-500 transition-all text-left flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                <ClipboardList className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center justify-between">
                  Primary Eye Care <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Main module for complete eye examination documentation & AI logbook generation.
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[11px] text-sky-600 dark:text-sky-400 font-semibold">
              <span>Start Examination</span>
              <span>13 Sections</span>
            </div>
          </button>

          {/* Button 2: Contact Lens Clinic */}
          <button
            onClick={() => onNavigate('contactLens')}
            className="group relative p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-md hover:border-indigo-400 dark:hover:border-indigo-500 transition-all text-left flex flex-col justify-between"
          >
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-[10px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Under Development
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center justify-between">
                  Contact Lens Clinic <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Contact lens fitting, over-refraction, and follow-up evaluation log.
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
              <span>Open Clinic</span>
              <span>CL Module</span>
            </div>
          </button>

          {/* Button 3: Previous Cases */}
          <button
            onClick={() => onNavigate('cases')}
            className="group p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-md hover:border-emerald-400 dark:hover:border-emerald-500 transition-all text-left flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                <FolderOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center justify-between">
                  Previous Cases <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  View saved cases, search records, edit, or duplicate templates.
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
              <span>View Library</span>
              <span>{savedCases.length} Records</span>
            </div>
          </button>

          {/* Button 4: Settings */}
          <button
            onClick={() => onNavigate('settings')}
            className="group p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-md hover:border-amber-400 dark:hover:border-amber-500 transition-all text-left flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                <Settings className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center justify-between">
                  Settings <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  User profile, student name, supervisor, dark mode, report preferences.
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
              <span>Preferences</span>
              <span>Profile</span>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Saved Records */}
      {recentCases.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Recent Saved Logbooks
            </h2>
            <button
              onClick={() => onNavigate('cases')}
              className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
            >
              View All ({savedCases.length})
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentCases.map((c) => (
              <div
                key={c.id}
                onClick={() => onViewReport(c)}
                className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-sky-400 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-sky-700 dark:text-sky-300 flex items-center gap-1">
                    <User className="w-3.5 h-3.5" /> {c.patient?.patientNumber || 'Patient'}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {c.patient?.date || 'Recent'}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-medium line-clamp-1">
                  {c.chiefComplaint?.mainComplaint || 'Primary Eye Care Examination'}
                </p>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between pt-1">
                  <span>Dx: {c.assessment?.OD?.[0] || 'Refractive Error'}</span>
                  <span className="text-sky-600 dark:text-sky-400 font-bold">View Logbook &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
