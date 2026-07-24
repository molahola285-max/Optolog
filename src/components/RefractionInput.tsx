import React from 'react';
import { RefractionValues, VADropdownValue } from '../types';
import { Plus, Minus } from 'lucide-react';

interface RefractionInputProps {
  label: string; // e.g. "Right Eye (OD)"
  values: RefractionValues;
  onChange: (updated: RefractionValues) => void;
  showAdd?: boolean;
}

export const RefractionInput: React.FC<RefractionInputProps> = ({
  label,
  values,
  onChange,
  showAdd = false,
}) => {
  const updateSphere = (delta: number) => {
    const val = Math.max(-20, Math.min(20, parseFloat((values.sphere + delta).toFixed(2))));
    onChange({ ...values, sphere: val });
  };

  const updateCylinder = (delta: number) => {
    const val = Math.max(-10, Math.min(0, parseFloat((values.cylinder + delta).toFixed(2))));
    onChange({ ...values, cylinder: val });
  };

  const updateAdd = (delta: number) => {
    const current = values.add || 0;
    const val = Math.max(0.75, Math.min(4.0, parseFloat((current + delta).toFixed(2))));
    onChange({ ...values, add: val });
  };

  const vaOptions: VADropdownValue[] = [
    '6/4',
    '6/5',
    '6/6',
    '6/7.5',
    '6/9',
    '6/12',
    '6/15',
    '6/18',
    '6/24',
    '6/36',
    '6/60',
    'CF',
    'HM',
    'PL',
    'NPL',
  ];

  return (
    <div className="p-3 sm:p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-3">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
        <span className="font-bold text-sm text-slate-800 dark:text-slate-100">{label}</span>
        <span className="font-mono font-semibold text-xs text-sky-600 dark:text-sky-400">
          {values.sphere >= 0 ? `+${values.sphere.toFixed(2)}` : values.sphere.toFixed(2)} /{' '}
          {values.cylinder.toFixed(2)} x {values.axis}°
          {values.add ? ` (Add +${values.add.toFixed(2)})` : ''}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Sphere */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
            Sphere (SPH)
          </label>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => updateSphere(-0.25)}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="number"
              step="0.25"
              min="-20"
              max="20"
              value={values.sphere}
              onChange={(e) =>
                onChange({ ...values, sphere: parseFloat(e.target.value) || 0 })
              }
              className="w-full text-center text-sm font-semibold py-1.5 px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
            <button
              type="button"
              onClick={() => updateSphere(0.25)}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Cylinder */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
            Cylinder (CYL)
          </label>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => updateCylinder(-0.25)}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="number"
              step="0.25"
              min="-10"
              max="0"
              value={values.cylinder}
              onChange={(e) =>
                onChange({ ...values, cylinder: parseFloat(e.target.value) || 0 })
              }
              className="w-full text-center text-sm font-semibold py-1.5 px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
            <button
              type="button"
              onClick={() => updateCylinder(0.25)}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Axis */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
            Axis (0 - 180°)
          </label>
          <input
            type="number"
            min="0"
            max="180"
            value={values.axis}
            onChange={(e) =>
              onChange({
                ...values,
                axis: Math.max(0, Math.min(180, parseInt(e.target.value) || 0)),
              })
            }
            className="w-full text-center text-sm font-semibold py-1.5 px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {/* ADD if required */}
        {showAdd && (
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Near ADD (+0.75 to +4.00)
            </label>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => updateAdd(-0.25)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <input
                type="number"
                step="0.25"
                min="0.75"
                max="4.00"
                value={values.add || 0.75}
                onChange={(e) =>
                  onChange({ ...values, add: parseFloat(e.target.value) || 0 })
                }
                className="w-full text-center text-sm font-semibold py-1.5 px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={() => updateAdd(0.25)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Resulting VA */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
            Visual Acuity (VA)
          </label>
          <select
            value={values.va}
            onChange={(e) => onChange({ ...values, va: e.target.value as VADropdownValue })}
            className="w-full text-sm font-semibold py-1.5 px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
          >
            <option value="">Select VA...</option>
            {vaOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
