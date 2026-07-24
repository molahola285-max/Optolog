import React from 'react';
import { ManagementData } from '../../types';
import { MANAGEMENT_OPTIONS } from '../../data/symptomDatabase';
import { OptionPickerWithLibrary } from '../common/OptionPickerWithLibrary';

interface ManagementSectionProps {
  data: ManagementData;
  onChange: (updated: ManagementData) => void;
}

export const ManagementSection: React.FC<ManagementSectionProps> = ({
  data,
  onChange,
}) => {
  return (
    <div className="space-y-4">
      <OptionPickerWithLibrary
        category="management"
        defaultOptions={MANAGEMENT_OPTIONS}
        selectedOptions={data.options}
        onChange={(val) => onChange({ ...data, options: val })}
        label="Clinical Management & Action Plan"
        colorTheme="sky"
        placeholder="e.g. Cycloplegic refraction, Myopia control lenses, Punctal plugs..."
      />

      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
          Custom Management Notes & Advice
        </label>
        <textarea
          rows={2}
          value={data.customManagement}
          onChange={(e) => onChange({ ...data, customManagement: e.target.value })}
          placeholder="e.g. Instill NPAT QID OU, warm compress 10 mins nightly for MGD, UV400 sunglasses advised outdoors..."
          className="w-full text-sm p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
        />
      </div>
    </div>
  );
};

