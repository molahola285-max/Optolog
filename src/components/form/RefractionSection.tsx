import React from 'react';
import { RefractionData } from '../../types';
import { RefractionInput } from '../RefractionInput';

interface RefractionSectionProps {
  data: RefractionData;
  onChange: (updated: RefractionData) => void;
}

export const RefractionSection: React.FC<RefractionSectionProps> = ({
  data,
  onChange,
}) => {
  return (
    <div className="space-y-6">
      {/* Retinoscopy */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Objective Refraction (Retinoscopy)
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RefractionInput
            label="Retinoscopy - Right Eye (OD)"
            values={data.retinoscopy.OD}
            onChange={(updated) =>
              onChange({
                ...data,
                retinoscopy: { ...data.retinoscopy, OD: updated },
              })
            }
          />
          <RefractionInput
            label="Retinoscopy - Left Eye (OS)"
            values={data.retinoscopy.OS}
            onChange={(updated) =>
              onChange({
                ...data,
                retinoscopy: { ...data.retinoscopy, OS: updated },
              })
            }
          />
        </div>
      </div>

      {/* Subjective Refraction */}
      <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
        <h4 className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
          Subjective Refraction & Prescribing Rx
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RefractionInput
            label="Subjective - Right Eye (OD)"
            values={data.subjective.OD}
            showAdd={true}
            onChange={(updated) =>
              onChange({
                ...data,
                subjective: { ...data.subjective, OD: updated },
              })
            }
          />
          <RefractionInput
            label="Subjective - Left Eye (OS)"
            values={data.subjective.OS}
            showAdd={true}
            onChange={(updated) =>
              onChange({
                ...data,
                subjective: { ...data.subjective, OS: updated },
              })
            }
          />
        </div>
      </div>
    </div>
  );
};
