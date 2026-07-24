import React, { useState } from 'react';
import { FindingDetail, CardStatus } from '../../types';
import { ThreeStateCard } from '../ThreeStateCard';
import { SPECIAL_TEST_ITEMS } from '../../data/symptomDatabase';
import { Plus, Trash2, PlusCircle, Check, X } from 'lucide-react';

interface SpecialTestsSectionProps {
  data: Record<string, FindingDetail>;
  onChange: (updated: Record<string, FindingDetail>) => void;
}

export const SpecialTestsSection: React.FC<SpecialTestsSectionProps> = ({
  data,
  onChange,
}) => {
  const [isAddingCustom, setIsAddingCustom] = useState(false);
  const [customTestName, setCustomTestName] = useState('');

  const handleStatusChange = (id: string, label: string, status: CardStatus) => {
    const current = data[id] || { id, label, status: 'grey', notesOD: '', notesOS: '' };
    onChange({
      ...data,
      [id]: { ...current, status, label },
    });
  };

  const handleNotesOD = (id: string, label: string, notesOD: string) => {
    const current = data[id] || { id, label, status: 'red', notesOD: '', notesOS: '' };
    onChange({
      ...data,
      [id]: { ...current, notesOD, label },
    });
  };

  const handleNotesOS = (id: string, label: string, notesOS: string) => {
    const current = data[id] || { id, label, status: 'red', notesOD: '', notesOS: '' };
    onChange({
      ...data,
      [id]: { ...current, notesOS, label },
    });
  };

  const handleAddCustomTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTestName.trim()) return;

    const trimmedName = customTestName.trim();
    const newId = `custom_test_${Date.now()}`;

    onChange({
      ...data,
      [newId]: {
        id: newId,
        label: trimmedName,
        status: 'grey',
        notesOD: '',
        notesOS: '',
      },
    });

    setCustomTestName('');
    setIsAddingCustom(false);
  };

  const handleDeleteCustomTest = (id: string) => {
    const updated = { ...data };
    delete updated[id];
    onChange(updated);
  };

  const setAllNormal = () => {
    const updated: Record<string, FindingDetail> = { ...data };
    SPECIAL_TEST_ITEMS.forEach((item) => {
      updated[item.id] = {
        id: item.id,
        label: item.label,
        status: 'green',
        notesOD: '',
        notesOS: '',
      };
    });
    onChange(updated);
  };

  // Build full list of test cards: Default (Amsler) + Custom items stored in data
  const defaultIds = new Set(SPECIAL_TEST_ITEMS.map((item) => item.id));
  const customItems = Object.keys(data)
    .filter((id) => !defaultIds.has(id))
    .map((id) => ({
      id,
      label: data[id]?.label || id,
      isCustom: true,
    }));

  const allTestItems = [
    ...SPECIAL_TEST_ITEMS.map((item) => ({ ...item, isCustom: false })),
    ...customItems,
  ];

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-3 bg-slate-100/80 dark:bg-slate-800/60 rounded-xl text-xs">
        <span className="text-slate-600 dark:text-slate-400 font-medium">
          Special Diagnostic Tests (Amsler Test & Custom Diagnostic Options).
        </span>

        <button
          type="button"
          onClick={setAllNormal}
          className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 transition-colors"
        >
          Mark Amsler Normal OU
        </button>
      </div>

      {/* Grid of Diagnostic Tests */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {allTestItems.map((item) => {
          const detail = data[item.id] || {
            id: item.id,
            label: item.label,
            status: 'grey',
            notesOD: '',
            notesOS: '',
          };

          return (
            <div key={item.id} className="relative group">
              <ThreeStateCard
                id={item.id}
                label={detail.label || item.label}
                status={detail.status}
                notesOD={detail.notesOD}
                notesOS={detail.notesOS}
                onChangeStatus={(s) => handleStatusChange(item.id, item.label, s)}
                onChangeNotesOD={(n) => handleNotesOD(item.id, item.label, n)}
                onChangeNotesOS={(n) => handleNotesOS(item.id, item.label, n)}
              />

              {/* Remove Custom Test Button */}
              {item.isCustom && (
                <button
                  type="button"
                  onClick={() => handleDeleteCustomTest(item.id)}
                  className="absolute top-3 right-20 p-1 rounded-lg bg-rose-100 dark:bg-rose-950/80 text-rose-600 hover:text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800 transition-colors text-xs flex items-center gap-1 font-semibold"
                  title="Remove custom diagnostic test"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Remove</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Other Diagnostic Option Button or Inline Form */}
      <div className="pt-2">
        {!isAddingCustom ? (
          <button
            type="button"
            onClick={() => setIsAddingCustom(true)}
            className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-sky-300 dark:border-sky-700/60 bg-sky-50/50 dark:bg-sky-950/20 hover:bg-sky-100/70 dark:hover:bg-sky-900/30 text-sky-700 dark:text-sky-300 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
          >
            <PlusCircle className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>Add Others / Additional Diagnostic Test</span>
          </button>
        ) : (
          <form
            onSubmit={handleAddCustomTest}
            className="p-4 rounded-2xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 space-y-3"
          >
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-sky-900 dark:text-sky-200 flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-sky-600" />
                New Diagnostic Test Name
              </label>
              <button
                type="button"
                onClick={() => setIsAddingCustom(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                autoFocus
                value={customTestName}
                onChange={(e) => setCustomTestName(e.target.value)}
                placeholder="e.g. Color Vision, IOP, OCT, Schirmer Test, Visual Field..."
                className="flex-1 text-xs px-3 py-2.5 rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={!customTestName.trim()}
                  className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <Check className="w-4 h-4" /> Save Test
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingCustom(false)}
                  className="px-3 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Once added, you can mark findings for Right Eye (OD) and Left Eye (OS).
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

