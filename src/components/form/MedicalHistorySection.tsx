import React from 'react';
import { MedicalHistory } from '../../types';
import { OptionPickerWithLibrary } from '../common/OptionPickerWithLibrary';

interface MedicalHistorySectionProps {
  data: MedicalHistory;
  onChange: (updated: MedicalHistory) => void;
}

export const MedicalHistorySection: React.FC<MedicalHistorySectionProps> = ({
  data,
  onChange,
}) => {
  const defaultConditions = [
    'Diabetes',
    'Hypertension',
    'Hypercholesterolemia',
    'Hepatitis',
    'Liver disease',
    'Thyroid disease',
    'Asthma',
    'Arthritis',
    'Cardiovascular disease',
  ];

  const defaultAllergies = [
    'Dust',
    'Seafood',
    'Medication',
    'Pollen',
    'Penicillin',
    'Latex',
    'Eye drops preservative',
  ];

  return (
    <div className="space-y-4">
      {/* Systemic Conditions */}
      <OptionPickerWithLibrary
        category="conditions"
        defaultOptions={defaultConditions}
        selectedOptions={data.conditions}
        onChange={(val) => onChange({ ...data, conditions: val })}
        label="Systemic Medical Conditions"
        colorTheme="rose"
        placeholder="e.g. Eczema, Migraine, Ehlers-Danlos syndrome..."
      />

      {/* Allergies */}
      <OptionPickerWithLibrary
        category="allergies"
        defaultOptions={defaultAllergies}
        selectedOptions={data.allergies}
        onChange={(val) => onChange({ ...data, allergies: val })}
        label="Known Allergies"
        colorTheme="amber"
        placeholder="e.g. Sulfa drugs, BAK preservative, Shellfish..."
      />

      {/* Systemic Medications */}
      <div>
        <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
          Current Systemic Medications
        </label>
        <input
          type="text"
          value={data.systemicMedications}
          onChange={(e) => onChange({ ...data, systemicMedications: e.target.value })}
          placeholder="e.g. Metformin 500mg BD, Amlodipine 5mg OD"
          className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
        />
      </div>
    </div>
  );
};

