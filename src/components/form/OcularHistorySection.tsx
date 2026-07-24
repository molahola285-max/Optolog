import React from 'react';
import { OcularHistory } from '../../types';

interface OcularHistorySectionProps {
  data: OcularHistory;
  onChange: (updated: OcularHistory) => void;
}

export const OcularHistorySection: React.FC<OcularHistorySectionProps> = ({
  data,
  onChange,
}) => {
  const dxList = [
    'Myopia',
    'Hyperopia',
    'Astigmatism',
    'Presbyopia',
    'Cataract',
    'Dry eye',
    'Glaucoma',
    'Amblyopia',
    'Strabismus',
    'Others',
  ];

  const togglePrevDiagnosis = (item: string) => {
    const list = data.previousExam.previousDiagnoses;
    const updated = list.includes(item)
      ? list.filter((d) => d !== item)
      : [...list, item];
    onChange({
      ...data,
      previousExam: { ...data.previousExam, previousDiagnoses: updated },
    });
  };

  return (
    <div className="space-y-5">
      {/* Previous Eye Exam */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Previous Eye Examination
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Last Examination Date / Timeframe
            </label>
            <input
              type="text"
              value={data.previousExam.lastExamDate}
              onChange={(e) =>
                onChange({
                  ...data,
                  previousExam: { ...data.previousExam, lastExamDate: e.target.value },
                })
              }
              placeholder="e.g. 1 year ago, Never, 6 months ago"
              className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Previous Known Diagnoses
          </label>
          <div className="flex flex-wrap gap-1.5">
            {dxList.map((dx) => {
              const active = data.previousExam.previousDiagnoses.includes(dx);
              return (
                <button
                  key={dx}
                  type="button"
                  onClick={() => togglePrevDiagnosis(dx)}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all ${
                    active
                      ? 'bg-sky-100 dark:bg-sky-900/60 text-sky-900 dark:text-sky-200 border-sky-300 dark:border-sky-700 font-bold'
                      : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {dx}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Spectacle & Contact Lens History */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
        {/* Spectacles */}
        <div>
          <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
            Spectacle Wear History
          </label>
          <select
            value={data.spectacles.wearerType}
            onChange={(e) =>
              onChange({
                ...data,
                spectacles: { ...data.spectacles, wearerType: e.target.value as any },
              })
            }
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
          >
            <option value="">Select wearer type...</option>
            <option value="Full-time wearer">Full-time wearer</option>
            <option value="Part-time wearer">Part-time wearer</option>
            <option value="Non spectacle wearer">Non spectacle wearer</option>
          </select>
        </div>

        {/* Contact Lens */}
        <div>
          <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
            Contact Lens Wearer
          </label>
          <select
            value={data.contactLens.isUser}
            onChange={(e) =>
              onChange({
                ...data,
                contactLens: { ...data.contactLens, isUser: e.target.value as any },
              })
            }
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          {data.contactLens.isUser === 'Yes' && (
            <div className="mt-2 space-y-2 p-3 bg-sky-50/50 dark:bg-slate-800/40 rounded-xl border border-sky-100 dark:border-slate-700">
              <input
                type="text"
                value={data.contactLens.lensType}
                onChange={(e) =>
                  onChange({
                    ...data,
                    contactLens: { ...data.contactLens, lensType: e.target.value },
                  })
                }
                placeholder="Lens Type (e.g. Soft Toric, Daily Disposable, RGP)"
                className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
              <input
                type="text"
                value={data.contactLens.wearingSchedule}
                onChange={(e) =>
                  onChange({
                    ...data,
                    contactLens: { ...data.contactLens, wearingSchedule: e.target.value },
                  })
                }
                placeholder="Wearing Schedule (e.g. 10 hours/day)"
                className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
          )}
        </div>
      </div>

      {/* Previous Ocular Conditions */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
        <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
          Previous Ocular Conditions
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { key: 'trauma', label: 'Trauma' },
            { key: 'surgery', label: 'Surgery' },
            { key: 'infection', label: 'Infection' },
            { key: 'eyeMedication', label: 'Eye Medication' },
          ].map((cond) => {
            const isChecked = (data.ocularConditions as any)[cond.key];
            return (
              <label
                key={cond.key}
                className={`flex items-center gap-2 p-2 rounded-xl border cursor-pointer text-xs font-semibold ${
                  isChecked
                    ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-300 text-sky-900 dark:text-sky-200'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      ocularConditions: {
                        ...data.ocularConditions,
                        [cond.key]: e.target.checked,
                      },
                    })
                  }
                  className="rounded text-sky-600 focus:ring-sky-500"
                />
                {cond.label}
              </label>
            );
          })}
        </div>
      </div>

      {/* Family History */}
      <div>
        <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
          Family Ocular & Medical History
        </label>
        <input
          type="text"
          value={data.familyHistory}
          onChange={(e) => onChange({ ...data, familyHistory: e.target.value })}
          placeholder="e.g. Mother has primary open-angle glaucoma, father has diabetes"
          className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
        />
      </div>
    </div>
  );
};
