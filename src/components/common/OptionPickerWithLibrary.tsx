import React, { useState, useEffect } from 'react';
import {
  LibraryCategory,
  getCustomLibrary,
  saveCustomOption,
  removeCustomOption,
} from '../../utils/customLibrary';
import { Plus, BookmarkPlus, X, Check, Sparkles } from 'lucide-react';

interface OptionPickerWithLibraryProps {
  category: LibraryCategory;
  defaultOptions: string[];
  selectedOptions: string[] | string;
  onChange: (selected: any) => void;
  label?: string;
  colorTheme?: 'sky' | 'emerald' | 'amber' | 'indigo' | 'rose' | 'slate';
  isSingle?: boolean;
  extraAction?: React.ReactNode;
  placeholder?: string;
}

export const OptionPickerWithLibrary: React.FC<OptionPickerWithLibraryProps> = ({
  category,
  defaultOptions,
  selectedOptions,
  onChange,
  label,
  colorTheme = 'sky',
  isSingle = false,
  extraAction,
  placeholder = 'Type custom option...',
}) => {
  const [customLibrary, setCustomLibrary] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [showAdder, setShowAdder] = useState(false);

  useEffect(() => {
    const lib = getCustomLibrary();
    setCustomLibrary(lib[category] || []);
  }, [category]);

  const activeList: string[] = isSingle
    ? typeof selectedOptions === 'string' && selectedOptions
      ? [selectedOptions]
      : []
    : Array.isArray(selectedOptions)
    ? selectedOptions
    : [];

  const handleToggle = (item: string) => {
    if (isSingle) {
      if (activeList.includes(item)) {
        onChange('');
      } else {
        onChange(item);
      }
    } else {
      const isSelected = activeList.includes(item);
      const updated = isSelected
        ? activeList.filter((i) => i !== item)
        : [...activeList, item];
      onChange(updated);
    }
  };

  const handleAddCustom = (saveToLib: boolean) => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    if (saveToLib) {
      const updatedLib = saveCustomOption(category, trimmed);
      setCustomLibrary(updatedLib);
    }

    if (!activeList.includes(trimmed)) {
      if (isSingle) {
        onChange(trimmed);
      } else {
        onChange([...activeList, trimmed]);
      }
    }

    setInputValue('');
  };

  const handleRemoveFromLibrary = (e: React.MouseEvent, item: string) => {
    e.stopPropagation();
    const updatedLib = removeCustomOption(category, item);
    setCustomLibrary(updatedLib);
  };

  // Combine default options and custom library without duplicates
  const allAvailableOptions = Array.from(
    new Set([...defaultOptions, ...customLibrary, ...activeList])
  );

  const themeClasses = {
    sky: {
      active: 'bg-sky-600 text-white border-sky-600 shadow-xs',
      inactive:
        'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800',
      customBadge: 'bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 border-sky-300 dark:border-sky-800',
    },
    emerald: {
      active: 'bg-emerald-600 text-white border-emerald-600 shadow-xs',
      inactive:
        'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800',
      customBadge: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
    },
    amber: {
      active: 'bg-amber-500 text-white border-amber-500 shadow-xs',
      inactive:
        'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800',
      customBadge: 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800',
    },
    indigo: {
      active: 'bg-indigo-600 text-white border-indigo-600 shadow-xs',
      inactive:
        'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800',
      customBadge: 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800',
    },
    rose: {
      active: 'bg-rose-600 text-white border-rose-600 shadow-xs',
      inactive:
        'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800',
      customBadge: 'bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-800',
    },
    slate: {
      active: 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 border-slate-800 dark:border-slate-200 shadow-xs',
      inactive:
        'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800',
      customBadge: 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700',
    },
  }[colorTheme];

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
            {label}
          </label>
          {extraAction}
        </div>
      )}

      {/* Option Chips */}
      <div className="flex flex-wrap gap-1.5">
        {allAvailableOptions.map((opt) => {
          const isSelected = activeList.includes(opt);
          const isSavedCustom = customLibrary.includes(opt);

          return (
            <div
              key={opt}
              onClick={() => handleToggle(opt)}
              className={`group cursor-pointer text-xs px-2.5 py-1 rounded-lg border font-semibold flex items-center gap-1.5 transition-all select-none ${
                isSelected ? themeClasses.active : themeClasses.inactive
              }`}
            >
              <span>{isSelected ? '✓ ' : '+ '}</span>
              <span>{opt}</span>
              {isSavedCustom && (
                <span
                  title="Remove from my library"
                  onClick={(e) => handleRemoveFromLibrary(e, opt)}
                  className="opacity-60 hover:opacity-100 p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/20 transition-opacity ml-0.5"
                >
                  <X className="w-3 h-3" />
                </span>
              )}
            </div>
          );
        })}

        {/* Button to open custom adder row */}
        {!showAdder && (
          <button
            type="button"
            onClick={() => setShowAdder(true)}
            className="text-xs px-2.5 py-1 rounded-lg border border-dashed border-sky-300 dark:border-sky-700 bg-sky-50/50 dark:bg-sky-950/30 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 font-bold transition-all flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Other / Add Option
          </button>
        )}
      </div>

      {/* Inline custom option adder */}
      {showAdder && (
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-sky-500" /> Type Custom Answer
            </span>
            <button
              type="button"
              onClick={() => {
                setShowAdder(false);
                setInputValue('');
              }}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustom(true);
                }
              }}
              placeholder={placeholder}
              className="flex-1 text-xs px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleAddCustom(false)}
                className="text-xs px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-bold transition-colors"
              >
                Use Once
              </button>
              <button
                type="button"
                onClick={() => handleAddCustom(true)}
                className="text-xs px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold transition-colors flex items-center gap-1 shadow-xs"
              >
                <BookmarkPlus className="w-3.5 h-3.5" /> Save to My Library
              </button>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">
            * 'Save to My Library' persists this option as a quick selectable chip for all your future logbooks.
          </p>
        </div>
      )}
    </div>
  );
};
