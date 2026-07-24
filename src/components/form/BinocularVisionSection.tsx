import React from 'react';
import { BinocularVisionData } from '../../types';

interface BinocularVisionSectionProps {
  data: BinocularVisionData;
  onChange: (updated: BinocularVisionData) => void;
}

export const BinocularVisionSection: React.FC<BinocularVisionSectionProps> = ({
  data,
  onChange,
}) => {
  const updateField = (field: keyof BinocularVisionData, val: string) => {
    onChange({ ...data, [field]: val });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-500 dark:text-slate-400 italic">
        Binocular Vision testing assesses motor and sensory coordination of both eyes together (no OD/OS separation required).
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {/* NPC */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            NPC (Near Point of Convergence)
          </label>
          <input
            type="text"
            value={data.npc}
            onChange={(e) => updateField('npc', e.target.value)}
            placeholder="e.g. 6 cm / 8 cm (break/recovery)"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* NPA */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            NPA (Near Point of Accommodation)
          </label>
          <input
            type="text"
            value={data.npa}
            onChange={(e) => updateField('npa', e.target.value)}
            placeholder="e.g. 10 cm OU"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* Amplitude of Accommodation (AA) */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            AA (Amplitude of Accommodation)
          </label>
          <input
            type="text"
            value={data.aa}
            onChange={(e) => updateField('aa', e.target.value)}
            placeholder="e.g. 10.0 D"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* Phoria Distance */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Phoria (Distance 6m)
          </label>
          <input
            type="text"
            value={data.phoriaDistance}
            onChange={(e) => updateField('phoriaDistance', e.target.value)}
            placeholder="e.g. Orthophoria, 2 XP"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* Phoria Near */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Phoria (Near 40cm)
          </label>
          <input
            type="text"
            value={data.phoriaNear}
            onChange={(e) => updateField('phoriaNear', e.target.value)}
            placeholder="e.g. 6 XP, 4 EP"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* PCT Distance */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            PCT (Prism Cover Test Distance)
          </label>
          <input
            type="text"
            value={data.pctDistance}
            onChange={(e) => updateField('pctDistance', e.target.value)}
            placeholder="e.g. Ortho"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* PCT Near */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            PCT (Prism Cover Test Near)
          </label>
          <input
            type="text"
            value={data.pctNear}
            onChange={(e) => updateField('pctNear', e.target.value)}
            placeholder="e.g. 4 XP"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* Hirschberg */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Hirschberg Corneal Reflex
          </label>
          <input
            type="text"
            value={data.hirschberg}
            onChange={(e) => updateField('hirschberg', e.target.value)}
            placeholder="e.g. Symmetrical, centered OU"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* Stereoacuity */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Stereoacuity (Randot / Titmus)
          </label>
          <input
            type="text"
            value={data.stereoacuity}
            onChange={(e) => updateField('stereoacuity', e.target.value)}
            placeholder="e.g. 40 seconds of arc"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* Worth 4 Dot Distance */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Worth 4 Dot (Distance)
          </label>
          <input
            type="text"
            value={data.worth4DotDistance}
            onChange={(e) => updateField('worth4DotDistance', e.target.value)}
            placeholder="e.g. 4 dots (fusion)"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* Worth 4 Dot Near */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Worth 4 Dot (Near)
          </label>
          <input
            type="text"
            value={data.worth4DotNear}
            onChange={(e) => updateField('worth4DotNear', e.target.value)}
            placeholder="e.g. 4 dots"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* AC/A Ratio */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            AC/A Ratio
          </label>
          <input
            type="text"
            value={data.acARatio}
            onChange={(e) => updateField('acARatio', e.target.value)}
            placeholder="e.g. 4:1"
            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>
      </div>
    </div>
  );
};
