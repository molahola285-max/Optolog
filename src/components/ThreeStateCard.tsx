import React from 'react';
import { CardStatus } from '../types';
import { CheckCircle2, AlertCircle, Circle, RotateCcw } from 'lucide-react';

interface ThreeStateCardProps {
  id: string;
  label: string;
  status: CardStatus;
  notesOD: string;
  notesOS: string;
  onChangeStatus: (status: CardStatus) => void;
  onChangeNotesOD: (notes: string) => void;
  onChangeNotesOS: (notes: string) => void;
  quickSuggestions?: string[];
}

export const ThreeStateCard: React.FC<ThreeStateCardProps> = ({
  id,
  label,
  status,
  notesOD,
  notesOS,
  onChangeStatus,
  onChangeNotesOD,
  onChangeNotesOS,
  quickSuggestions = [],
}) => {
  const handleTap = () => {
    if (status === 'grey') {
      onChangeStatus('green');
    } else if (status === 'green') {
      onChangeStatus('red');
    } else {
      onChangeStatus('grey');
    }
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChangeStatus('grey');
  };

  return (
    <div
      id={`card-${id}`}
      className={`rounded-xl border transition-all duration-200 overflow-hidden ${
        status === 'grey'
          ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60'
          : status === 'green'
          ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/60'
          : 'bg-rose-50/80 dark:bg-rose-950/20 border-rose-300 dark:border-rose-800/80 shadow-sm'
      }`}
    >
      {/* Card Header Tap Area */}
      <div
        onClick={handleTap}
        className="p-3 sm:p-4 flex items-center justify-between cursor-pointer select-none"
      >
        <div className="flex items-center gap-2.5">
          {status === 'grey' && (
            <Circle className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0" />
          )}
          {status === 'green' && (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          )}
          {status === 'red' && (
            <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
          )}
          <span
            className={`font-medium text-sm sm:text-base ${
              status === 'grey'
                ? 'text-slate-700 dark:text-slate-300'
                : status === 'green'
                ? 'text-emerald-900 dark:text-emerald-200 font-semibold'
                : 'text-rose-900 dark:text-rose-200 font-bold'
            }`}
          >
            {label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Status Badge */}
          {status === 'grey' && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-slate-200/70 dark:bg-slate-700 text-slate-600 dark:text-slate-400 font-medium">
              Not Selected
            </span>
          )}
          {status === 'green' && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-300 dark:border-emerald-700">
              Normal OU
            </span>
          )}
          {status === 'red' && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300 font-semibold border border-rose-300 dark:border-rose-700">
              Abnormal
            </span>
          )}

          {status !== 'grey' && (
            <button
              id={`reset-${id}`}
              type="button"
              onClick={handleReset}
              className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              title="Reset finding"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Abnormal Detail Inputs (OD and OS Separate) */}
      {status === 'red' && (
        <div className="px-3 pb-3 sm:px-4 sm:pb-4 pt-1 border-t border-rose-200 dark:border-rose-900/40 space-y-3 bg-white/60 dark:bg-slate-900/40">
          <p className="text-xs font-semibold text-rose-700 dark:text-rose-300 uppercase tracking-wider">
            Required Abnormal Finding Documentation
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* OD */}
            <div>
              <label
                htmlFor={`notes-od-${id}`}
                className="block text-xs font-bold text-sky-800 dark:text-sky-300 mb-1"
              >
                Right Eye (OD)
              </label>
              <input
                id={`notes-od-${id}`}
                type="text"
                value={notesOD}
                onChange={(e) => onChangeNotesOD(e.target.value)}
                placeholder="e.g., Cortical spoking / NS++ / Staining 2+"
                className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-rose-500 focus:outline-none"
              />
            </div>

            {/* OS */}
            <div>
              <label
                htmlFor={`notes-os-${id}`}
                className="block text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-1"
              >
                Left Eye (OS)
              </label>
              <input
                id={`notes-os-${id}`}
                type="text"
                value={notesOS}
                onChange={(e) => onChangeNotesOS(e.target.value)}
                placeholder="e.g., Clear lens / TBUT 4s / Mild hyperemia"
                className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-rose-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Quick Suggestions Chips if provided */}
          {quickSuggestions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 mr-1">
                Quick phrases:
              </span>
              {quickSuggestions.map((sug, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (!notesOD) onChangeNotesOD(sug);
                    if (!notesOS) onChangeNotesOS(sug);
                  }}
                  className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  {sug}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
