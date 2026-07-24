import React from 'react';
import { FollowUpData } from '../../types';
import { Calendar } from 'lucide-react';
import { OptionPickerWithLibrary } from '../common/OptionPickerWithLibrary';

interface FollowUpSectionProps {
  data: FollowUpData;
  onChange: (updated: FollowUpData) => void;
}

export const FollowUpSection: React.FC<FollowUpSectionProps> = ({
  data,
  onChange,
}) => {
  const defaultInvestigations = [
    'VA',
    'RX (Refraction)',
    'SL (Slit Lamp)',
    'Fundus Examination',
    'OCT Imaging',
    'Amsler Grid',
    'HVF (Visual Field)',
    'IOP Tonometer',
    'Corneal Topography',
    'TBUT / Staining',
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* TCA Date */}
        <div>
          <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-sky-500" /> TCA (To Come Again) / Follow-up Schedule
          </label>
          <input
            type="text"
            value={data.tcaDate}
            onChange={(e) => onChange({ ...data, tcaDate: e.target.value })}
            placeholder="e.g. 2 weeks, 1 month, PRN (as needed), 1 year"
            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold"
          />
        </div>
      </div>

      {/* Further Investigations */}
      <OptionPickerWithLibrary
        category="investigations"
        defaultOptions={defaultInvestigations}
        selectedOptions={data.furtherInvestigations}
        onChange={(val) => onChange({ ...data, furtherInvestigations: val })}
        label="Pending / Required Further Investigations at Follow-Up"
        colorTheme="sky"
        placeholder="e.g. Pachymetry, Gonioscopy, Cycloplegic retinoscopy..."
      />
    </div>
  );
};

