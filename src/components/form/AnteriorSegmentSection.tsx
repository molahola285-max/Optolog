import React from 'react';
import { FindingDetail, CardStatus } from '../../types';
import { ThreeStateCard } from '../ThreeStateCard';
import { ANTERIOR_SEGMENT_ITEMS } from '../../data/symptomDatabase';

interface AnteriorSegmentSectionProps {
  data: Record<string, FindingDetail>;
  onChange: (updated: Record<string, FindingDetail>) => void;
}

export const AnteriorSegmentSection: React.FC<AnteriorSegmentSectionProps> = ({
  data,
  onChange,
}) => {
  const handleStatusChange = (id: string, status: CardStatus) => {
    const current = data[id] || { id, label: id, status: 'grey', notesOD: '', notesOS: '' };
    onChange({
      ...data,
      [id]: { ...current, status },
    });
  };

  const handleNotesOD = (id: string, notesOD: string) => {
    const current = data[id] || { id, label: id, status: 'red', notesOD: '', notesOS: '' };
    onChange({
      ...data,
      [id]: { ...current, notesOD },
    });
  };

  const handleNotesOS = (id: string, notesOS: string) => {
    const current = data[id] || { id, label: id, status: 'red', notesOD: '', notesOS: '' };
    onChange({
      ...data,
      [id]: { ...current, notesOS },
    });
  };

  const setAllNormal = () => {
    const updated: Record<string, FindingDetail> = { ...data };
    ANTERIOR_SEGMENT_ITEMS.forEach((item) => {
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

  return (
    <div className="space-y-4">
      {/* Legend & Quick Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-3 bg-slate-100/80 dark:bg-slate-800/60 rounded-xl text-xs">
        <div className="flex items-center gap-3">
          <span className="font-bold text-slate-700 dark:text-slate-300">Tap Card:</span>
          <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600 inline-block"></span> Grey (Untested)
          </span>
          <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> Green (Normal)
          </span>
          <span className="flex items-center gap-1 text-rose-700 dark:text-rose-400 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span> Red (Abnormal)
          </span>
        </div>

        <button
          type="button"
          onClick={setAllNormal}
          className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 transition-colors"
        >
          Mark All Normal OU
        </button>
      </div>

      {/* Grid of 3-State Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {ANTERIOR_SEGMENT_ITEMS.map((item) => {
          const detail = data[item.id] || {
            id: item.id,
            label: item.label,
            status: 'grey',
            notesOD: '',
            notesOS: '',
          };

          return (
            <ThreeStateCard
              key={item.id}
              id={item.id}
              label={item.label}
              status={detail.status}
              notesOD={detail.notesOD}
              notesOS={detail.notesOS}
              onChangeStatus={(s) => handleStatusChange(item.id, s)}
              onChangeNotesOD={(n) => handleNotesOD(item.id, n)}
              onChangeNotesOS={(n) => handleNotesOS(item.id, n)}
            />
          );
        })}
      </div>
    </div>
  );
};
