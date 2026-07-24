import React from 'react';
import { UserSettings, DEFAULT_USER_SETTINGS } from '../types';
import { User, ShieldCheck, Moon, Sun, Settings, Check } from 'lucide-react';

interface SettingsModalProps {
  settings?: UserSettings;
  onChangeSettings: (updated: UserSettings) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings = DEFAULT_USER_SETTINGS,
  onChangeSettings,
  onClose,
}) => {
  const safeSettings = { ...DEFAULT_USER_SETTINGS, ...(settings || {}) };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold">
          <Settings className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Application & Profile Settings
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Customize student profile, report style, and application preferences
          </p>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
          <User className="w-4 h-4 text-sky-600" /> Student Profile
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Student Optometrist Name
            </label>
            <input
              type="text"
              value={safeSettings.studentName || ''}
              onChange={(e) =>
                onChangeSettings({ ...safeSettings, studentName: e.target.value })
              }
              placeholder="e.g. Alex Tan"
              className="w-full text-sm px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-500" /> Clinical Supervisor
            </label>
            <input
              type="text"
              value={safeSettings.supervisor || ''}
              onChange={(e) =>
                onChangeSettings({ ...safeSettings, supervisor: e.target.value })
              }
              placeholder="e.g. Assoc. Prof. Dr. Wong"
              className="w-full text-sm px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>
      </div>

      {/* Formatting & Behavior Preferences */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Report Formatting & Workflow Preferences
        </h3>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              University Logbook Format Style
            </label>
            <select
              value={safeSettings.universityStyle || 'Standard UK/US'}
              onChange={(e) =>
                onChangeSettings({
                  ...safeSettings,
                  universityStyle: e.target.value as any,
                })
              }
              className="w-full text-sm px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            >
              <option value="Standard UK/US">Standard UK/US University Style</option>
              <option value="Abridged Logbook">Abridged Quick Logbook Style</option>
              <option value="Detailed Academic">Detailed Academic Write-up Style</option>
            </select>
          </div>

          <label className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer">
            <div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                Smart Section Auto-Expansion
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Automatically expand examination cards relevant to selected diagnoses (e.g. Dry eye expands TBUT)
              </span>
            </div>
            <input
              type="checkbox"
              checked={Boolean(safeSettings.autoExpandOnDiagnosis)}
              onChange={(e) =>
                onChangeSettings({
                  ...safeSettings,
                  autoExpandOnDiagnosis: e.target.checked,
                })
              }
              className="w-4 h-4 text-sky-600 rounded"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer">
            <div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                Auto-Save While Typing
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Automatically persist working logbook draft into local storage
              </span>
            </div>
            <input
              type="checkbox"
              checked={Boolean(safeSettings.autoSave)}
              onChange={(e) =>
                onChangeSettings({ ...safeSettings, autoSave: e.target.checked })
              }
              className="w-4 h-4 text-sky-600 rounded"
            />
          </label>
        </div>
      </div>

      {/* Theme Toggle */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {safeSettings.darkMode ? (
            <Moon className="w-5 h-5 text-indigo-400" />
          ) : (
            <Sun className="w-5 h-5 text-amber-500" />
          )}
          <div>
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
              Appearance Theme
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Current: {safeSettings.darkMode ? 'Dark Mode' : 'Light Mode'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            onChangeSettings({ ...safeSettings, darkMode: !safeSettings.darkMode })
          }
          className="px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
        >
          Toggle Theme
        </button>
      </div>

      <div className="flex justify-end pt-2">
        <button
          onClick={onClose}
          className="px-6 py-2.5 rounded-xl font-bold bg-sky-600 hover:bg-sky-700 text-white shadow-md flex items-center gap-1.5 text-sm"
        >
          <Check className="w-4 h-4" /> Save & Return
        </button>
      </div>
    </div>
  );
};
