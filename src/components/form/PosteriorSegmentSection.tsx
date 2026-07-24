import React from 'react';
import { FindingDetail, CardStatus } from '../../types';
import { ThreeStateCard } from '../ThreeStateCard';
import { POSTERIOR_SEGMENT_ITEMS } from '../../data/symptomDatabase';

interface PosteriorSegmentSectionProps {
  data: Record<string, FindingDetail>;
  onChange: (updated: Record<string, FindingDetail>) => void;
}

export const PosteriorSegmentSection: React.FC<PosteriorSegmentSectionProps> = ({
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
    POSTERIOR_SEGMENT_ITEMS.forEach((item) => {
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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-3 bg-slate-100/80 dark:bg-slate-800/60 rounded-xl text-xs">
        <span className="text-slate-600 dark:text-slate-400">
          Posterior segment exam (Optic Disc, CDR, Macula, Retina, Blood Vessels OU).
        </span>

        <button
          type="button"
          onClick={setAllNormal}
          className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 transition-colors"
        >
          Mark All Normal OU
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {POSTERIOR_SEGMENT_ITEMS.map((item) => {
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
