import React from 'react';
import { UserSettings, UserAccount } from '../types';
import { Eye, Moon, Sun, FolderOpen, Settings, Home, FileText, Shield, LogOut } from 'lucide-react';

interface HeaderProps {
  currentTab?: 'dashboard' | 'form' | 'contactLens' | 'cases' | 'settings';
  setCurrentTab?: (tab: 'dashboard' | 'form' | 'contactLens' | 'cases' | 'settings') => void;
  activeTab?: 'dashboard' | 'form' | 'contactLens' | 'cases' | 'settings';
  onSelectTab?: (tab: 'dashboard' | 'form' | 'contactLens' | 'cases' | 'settings') => void;
  settings?: UserSettings;
  darkMode?: boolean;
  onToggleDarkMode: () => void;
  savedCasesCount?: number;
  currentUser?: UserAccount | null;
  isAdmin?: boolean;
  onOpenAdminPanel?: () => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  activeTab,
  onSelectTab,
  settings,
  darkMode,
  onToggleDarkMode,
  savedCasesCount = 0,
  currentUser,
  isAdmin,
  onOpenAdminPanel,
  onLogout,
}) => {
  const tab = currentTab || activeTab || 'dashboard';
  const setTab = (t: 'dashboard' | 'form' | 'contactLens' | 'cases' | 'settings') => {
    if (setCurrentTab) setCurrentTab(t);
    if (onSelectTab) onSelectTab(t);
  };

  const isDark = darkMode ?? settings?.darkMode ?? false;

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
        {/* Brand & Home shortcut */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setTab('dashboard')}
            className="flex items-center gap-2 sm:gap-3 group focus:outline-none text-left"
            title="Go to Dashboard"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-sky-500 rounded-lg flex items-center justify-center font-bold text-white text-sm sm:text-base shadow-sm shadow-sky-500/30 group-hover:bg-sky-400 transition-colors">
              OL
            </div>
            <div>
              <h1 className="text-sm sm:text-lg font-bold text-white tracking-tight flex items-center gap-1.5">
                OptoLog <span className="text-[10px] sm:text-xs text-sky-400 font-normal px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700">PWA</span>
                <span className="hidden xl:inline-flex items-center gap-1 text-[10px] text-emerald-400 font-semibold px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-800/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Real-Time Cloud Linked
                </span>
              </h1>
              <p className="text-[10px] text-slate-400 hidden sm:block font-medium">
                Primary Eye Care Clinical Logbook
              </p>
            </div>
          </button>
        </div>

        {/* Center Navigation Bar (Desktop & Tablet) */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setTab('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              tab === 'dashboard'
                ? 'bg-sky-600 text-white font-bold shadow-sm shadow-sky-900/40'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Home className="w-3.5 h-3.5" /> Dashboard
          </button>
          <button
            onClick={() => setTab('form')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              tab === 'form'
                ? 'bg-sky-600 text-white font-bold shadow-sm shadow-sky-900/40'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> Primary Eye Care
          </button>
          <button
            onClick={() => setTab('contactLens')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              tab === 'contactLens'
                ? 'bg-sky-600 text-white font-bold shadow-sm shadow-sky-900/40'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-sky-300" />
            <span>Contact Lens Clinic</span>
            <span className="ml-1 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Under Dev
            </span>
          </button>
          <button
            onClick={() => setTab('cases')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              tab === 'cases'
                ? 'bg-sky-600 text-white font-bold shadow-sm shadow-sky-900/40'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5" /> Saved Cases ({savedCasesCount})
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Direct Home Button for Mobile & Small Screens */}
          <button
            type="button"
            onClick={() => setTab('dashboard')}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
              tab === 'dashboard'
                ? 'bg-sky-600 border-sky-500 text-white'
                : 'border-slate-800 bg-slate-800/80 hover:bg-slate-700 text-slate-300'
            }`}
            title="Go to Dashboard"
          >
            <Home className="w-4 h-4 text-sky-400" />
            <span className="hidden sm:inline">Home</span>
          </button>

          {/* Student Profile Badge */}
          <div className="hidden sm:flex items-center gap-2.5 px-3 py-1 bg-slate-800/90 rounded-lg border border-slate-700">
            <div className="w-7 h-7 rounded-full bg-sky-600 flex items-center justify-center font-bold text-xs text-white border border-sky-500">
              {currentUser?.name ? currentUser.name.slice(0, 2).toUpperCase() : isAdmin ? 'AD' : settings?.studentName ? settings.studentName.slice(0, 2).toUpperCase() : 'ST'}
            </div>
            <div className="hidden lg:flex flex-col">
              <span className="text-xs font-bold text-white leading-none">
                {currentUser?.name || (isAdmin ? 'System Administrator' : settings?.studentName || 'Optometry Student')}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">
                {isAdmin ? 'Admin Mode' : currentUser?.email || 'Clinical Logbook'}
              </span>
            </div>
          </div>

          {/* Admin Button */}
          {onOpenAdminPanel && (
            <button
              type="button"
              onClick={onOpenAdminPanel}
              className="px-2.5 py-1.5 rounded-lg border border-sky-600/60 bg-sky-950/60 hover:bg-sky-900 text-sky-300 font-bold text-xs transition-colors flex items-center gap-1.5 shadow-sm"
              title="Admin Control Panel"
            >
              <Shield className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          )}

          {/* Settings Button */}
          <button
            onClick={() => setTab('settings')}
            className={`p-2 rounded-lg border transition-colors ${
              tab === 'settings'
                ? 'bg-sky-600 border-sky-500 text-white'
                : 'border-slate-800 bg-slate-800/80 hover:bg-slate-700 text-slate-300'
            }`}
            title="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Dark mode button */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-lg border border-slate-800 bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
          </button>

          {/* Logout Button */}
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="p-2 rounded-lg border border-slate-800 bg-slate-800 hover:bg-rose-950 hover:border-rose-700 text-slate-300 hover:text-rose-200 transition-colors"
              title="Log Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
