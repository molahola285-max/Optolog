import React from 'react';
import { VisualAcuityData, VADropdownValue, NearVADropdownValue } from '../../types';

interface VisualAcuitySectionProps {
  data: VisualAcuityData;
  onChange: (updated: VisualAcuityData) => void;
}

export const VisualAcuitySection: React.FC<VisualAcuitySectionProps> = ({
  data,
  onChange,
}) => {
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

  const nearVaOptions: NearVADropdownValue[] = [
    'N4',
    'N5',
    'N6',
    'N8',
    'N10',
    'N12',
    'N18',
    'N24',
  ];

  const updateEye = (
    eye: 'OD' | 'OS',
    field: keyof VisualAcuityData['OD'],
    val: string
  ) => {
    onChange({
      ...data,
      [eye]: {
        ...data[eye],
        [field]: val,
      },
    });
  };

  return (
    <div className="space-y-4">
      {/* Table format */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="p-3">Examination Finding</th>
              <th className="p-3 bg-sky-50/60 dark:bg-sky-950/30 text-sky-800 dark:text-sky-300">
                Right Eye (OD)
              </th>
              <th className="p-3 bg-emerald-50/60 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300">
                Left Eye (OS)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
            {/* Unaided VA */}
            <tr>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">
                Unaided VA
              </td>
              <td className="p-2">
                <select
                  value={data.OD.unaidedVA}
                  onChange={(e) => updateEye('OD', 'unaidedVA', e.target.value)}
                  className="w-full text-sm font-semibold p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Select...</option>
                  {vaOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
              <td className="p-2">
                <select
                  value={data.OS.unaidedVA}
                  onChange={(e) => updateEye('OS', 'unaidedVA', e.target.value)}
                  className="w-full text-sm font-semibold p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Select...</option>
                  {vaOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
            </tr>

            {/* Pinhole (PH) or +1.00 DS Test */}
            <tr>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">
                <div className="space-y-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-normal">
                    Test Method:
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onChange({ ...data, pinholeTestType: 'Pinhole (PH)' })}
                      className={`text-[11px] px-2 py-1 rounded-md font-bold transition-all border ${
                        (data.pinholeTestType || 'Pinhole (PH)') === 'Pinhole (PH)'
                          ? 'bg-sky-600 text-white border-sky-600'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      Pinhole (PH)
                    </button>
                    <button
                      type="button"
                      onClick={() => onChange({ ...data, pinholeTestType: '+1.00 DS Test' })}
                      className={`text-[11px] px-2 py-1 rounded-md font-bold transition-all border ${
                        data.pinholeTestType === '+1.00 DS Test'
                          ? 'bg-sky-600 text-white border-sky-600'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      +1.00 DS Test
                    </button>
                  </div>
                </div>
              </td>
              <td className="p-2">
                <select
                  value={data.OD.pinholeVA}
                  onChange={(e) => updateEye('OD', 'pinholeVA', e.target.value)}
                  className="w-full text-sm font-semibold p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Select...</option>
                  {vaOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
              <td className="p-2">
                <select
                  value={data.OS.pinholeVA}
                  onChange={(e) => updateEye('OS', 'pinholeVA', e.target.value)}
                  className="w-full text-sm font-semibold p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Select...</option>
                  {vaOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
            </tr>

            {/* Aided VA */}
            <tr>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">
                Aided VA
              </td>
              <td className="p-2">
                <select
                  value={data.OD.aidedVA}
                  onChange={(e) => updateEye('OD', 'aidedVA', e.target.value)}
                  className="w-full text-sm font-semibold p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Select...</option>
                  {vaOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
              <td className="p-2">
                <select
                  value={data.OS.aidedVA}
                  onChange={(e) => updateEye('OS', 'aidedVA', e.target.value)}
                  className="w-full text-sm font-semibold p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Select...</option>
                  {vaOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
            </tr>

            {/* Near VA */}
            <tr>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">
                Near VA
              </td>
              <td className="p-2">
                <select
                  value={data.OD.nearVA}
                  onChange={(e) => updateEye('OD', 'nearVA', e.target.value)}
                  className="w-full text-sm font-semibold p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Select Near VA...</option>
                  {nearVaOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
              <td className="p-2">
                <select
                  value={data.OS.nearVA}
                  onChange={(e) => updateEye('OS', 'nearVA', e.target.value)}
                  className="w-full text-sm font-semibold p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Select Near VA...</option>
                  {nearVaOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
            </tr>

            {/* Working Distance */}
            <tr>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">
                Working Distance
              </td>
              <td className="p-2">
                <input
                  type="text"
                  value={data.OD.workingDistance}
                  onChange={(e) => updateEye('OD', 'workingDistance', e.target.value)}
                  placeholder="e.g. 40 cm"
                  className="w-full text-sm p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </td>
              <td className="p-2">
                <input
                  type="text"
                  value={data.OS.workingDistance}
                  onChange={(e) => updateEye('OS', 'workingDistance', e.target.value)}
                  placeholder="e.g. 40 cm"
                  className="w-full text-sm p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
