import React from 'react';
import { PatientDetails } from '../../types';
import { User, Calendar, Briefcase } from 'lucide-react';
import { OptionPickerWithLibrary } from '../common/OptionPickerWithLibrary';

interface PatientDetailsSectionProps {
  data: PatientDetails;
  onChange: (updated: PatientDetails) => void;
}

export const PatientDetailsSection: React.FC<PatientDetailsSectionProps> = ({
  data,
  onChange,
}) => {
  const defaultEthnicities = [
    'Malay (M)',
    'Indian (I)',
    'Chinese (C)',
    'Caucasian',
    'Eurasian',
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {/* Patient ID / Number */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
            <User className="w-3.5 h-3.5 text-sky-500" /> Patient ID / MRN
          </label>
          <input
            type="text"
            value={data.patientNumber}
            onChange={(e) => onChange({ ...data, patientNumber: e.target.value })}
            placeholder="e.g. PEC-2026-8821"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
          />
        </div>

        {/* Age */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Age (Years)
          </label>
          <input
            type="number"
            min="0"
            max="120"
            value={data.age}
            onChange={(e) => onChange({ ...data, age: e.target.value })}
            placeholder="e.g. 45"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Gender
          </label>
          <select
            value={data.gender}
            onChange={(e) => onChange({ ...data, gender: e.target.value as any })}
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            <option value="">Select gender...</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Occupation */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
            <Briefcase className="w-3.5 h-3.5 text-sky-500" /> Occupation
          </label>
          <input
            type="text"
            value={data.occupation}
            onChange={(e) => onChange({ ...data, occupation: e.target.value })}
            placeholder="e.g. Software Engineer, Student, Accountant"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
          />
        </div>

        {/* Examination Date */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-sky-500" /> Date
          </label>
          <input
            type="date"
            value={data.date}
            onChange={(e) => onChange({ ...data, date: e.target.value })}
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Race / Ethnicity Selection with M / I / C Options & Library */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
        <OptionPickerWithLibrary
          category="ethnicities"
          defaultOptions={defaultEthnicities}
          selectedOptions={data.race}
          onChange={(val) => onChange({ ...data, race: val })}
          label="Race / Ethnicity (M / I / C)"
          isSingle={true}
          colorTheme="sky"
          placeholder="e.g. Kadazan, Dayak, Arab, Caucasian..."
        />
      </div>
    </div>
  );
};

