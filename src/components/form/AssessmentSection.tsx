import React, { useState } from 'react';
import { DiagnosisEntry, DDxSuggestion, OptometryCase } from '../../types';
import { DIAGNOSIS_OPTIONS } from '../../data/symptomDatabase';
import { computeDifferentialDiagnoses, DIAGNOSIS_SMART_EXPANSIONS } from '../../data/clinicalRules';
import { OptionPickerWithLibrary } from '../common/OptionPickerWithLibrary';
import { Stethoscope, Check, Lightbulb, Sparkles } from 'lucide-react';

interface AssessmentSectionProps {
  data: DiagnosisEntry;
  fullCase: OptometryCase;
  onChange: (updated: DiagnosisEntry) => void;
  onTriggerSmartExpansion?: (diagnosis: string) => void;
}

export const AssessmentSection: React.FC<AssessmentSectionProps> = ({
  data,
  fullCase,
  onChange,
  onTriggerSmartExpansion,
}) => {
  const [ddxList, setDdxList] = useState<DDxSuggestion[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleODChange = (newList: string[]) => {
    const newlyAdded = newList.find((item) => !data.OD.includes(item));
    onChange({ ...data, OD: newList });
    if (newlyAdded && onTriggerSmartExpansion && DIAGNOSIS_SMART_EXPANSIONS[newlyAdded]) {
      onTriggerSmartExpansion(newlyAdded);
    }
  };

  const handleOSChange = (newList: string[]) => {
    const newlyAdded = newList.find((item) => !data.OS.includes(item));
    onChange({ ...data, OS: newList });
    if (newlyAdded && onTriggerSmartExpansion && DIAGNOSIS_SMART_EXPANSIONS[newlyAdded]) {
      onTriggerSmartExpansion(newlyAdded);
    }
  };

  const handleRunDDxAssistant = async () => {
    setIsAnalyzing(true);
    const ruleBased = computeDifferentialDiagnoses(fullCase);

    try {
      const res = await fetch('/api/ddx-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chiefComplaint: fullCase.chiefComplaint,
          abnormalFindings: {
            anterior: fullCase.anteriorSegment,
            posterior: fullCase.posteriorSegment,
            special: fullCase.specialTests,
          },
          medicalHistory: fullCase.medicalHistory,
        }),
      });
      const resData = await res.json();
      if (resData.success && Array.isArray(resData.suggestions) && resData.suggestions.length > 0) {
        setDdxList(resData.suggestions);
      } else {
        setDdxList(ruleBased);
      }
    } catch {
      setDdxList(ruleBased);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const confirmDDx = (sug: DDxSuggestion) => {
    const eye = sug.eye === 'OS' ? 'OS' : 'OD';
    if (!data[eye].includes(sug.condition)) {
      onChange({
        ...data,
        [eye]: [...data[eye], sug.condition],
      });
    }

    setDdxList((prev) =>
      prev.map((item) => (item.id === sug.id ? { ...item, confirmed: true } : item))
    );
  };

  return (
    <div className="space-y-6">
      {/* OD and OS Diagnosis Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* OD */}
        <div className="p-4 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/30 dark:bg-sky-950/20 space-y-3">
          <div className="flex items-center justify-between border-b border-sky-200 dark:border-sky-800/60 pb-2">
            <span className="font-bold text-sm text-sky-900 dark:text-sky-200">
              Right Eye Diagnosis (OD)
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 font-semibold">
              {data.OD.length} selected
            </span>
          </div>

          <OptionPickerWithLibrary
            category="diagnoses"
            defaultOptions={DIAGNOSIS_OPTIONS.filter((d) => d !== 'Others')}
            selectedOptions={data.OD}
            onChange={handleODChange}
            colorTheme="sky"
            placeholder="e.g. Meibomian Gland Dysfunction, Ocular Rosacea..."
          />

          <input
            type="text"
            value={data.customOD}
            onChange={(e) => onChange({ ...data, customOD: e.target.value })}
            placeholder="Additional OD diagnosis notes..."
            className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>

        {/* OS */}
        <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/20 space-y-3">
          <div className="flex items-center justify-between border-b border-emerald-200 dark:border-emerald-800/60 pb-2">
            <span className="font-bold text-sm text-emerald-900 dark:text-emerald-200">
              Left Eye Diagnosis (OS)
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 font-semibold">
              {data.OS.length} selected
            </span>
          </div>

          <OptionPickerWithLibrary
            category="diagnoses"
            defaultOptions={DIAGNOSIS_OPTIONS.filter((d) => d !== 'Others')}
            selectedOptions={data.OS}
            onChange={handleOSChange}
            colorTheme="emerald"
            placeholder="e.g. Epiretinal Membrane, Central Serous Chorioretinopathy..."
          />

          <input
            type="text"
            value={data.customOS}
            onChange={(e) => onChange({ ...data, customOS: e.target.value })}
            placeholder="Additional OS diagnosis notes..."
            className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
          />
        </div>
      </div>

      {/* Differential Diagnosis Assistant */}
      <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50/80 to-slate-50 dark:from-slate-800/80 dark:to-slate-900/80 border border-indigo-200 dark:border-indigo-800/60 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                Differential Diagnosis Assistant (DDX)
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Analyze signs & symptoms to suggest probable differential diagnoses.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRunDDxAssistant}
            disabled={isAnalyzing}
            className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-colors disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isAnalyzing ? 'Analyzing Clinical Signs...' : 'Generate DDX Suggestions'}
          </button>
        </div>

        {/* DDX Suggestions List */}
        {ddxList.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-indigo-100 dark:border-slate-700">
            {ddxList.map((sug) => (
              <div
                key={sug.id || sug.condition}
                className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-indigo-900 dark:text-indigo-200">
                      {sug.condition}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold">
                      {sug.eye}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {sug.reasoning}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => confirmDDx(sug)}
                  disabled={sug.confirmed}
                  className={`shrink-0 text-xs font-bold px-3 py-1.5 rounded-lg border transition-all ${
                    sug.confirmed
                      ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 border-emerald-300'
                      : 'bg-indigo-50 dark:bg-indigo-900/40 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 border-indigo-200'
                  }`}
                >
                  {sug.confirmed ? (
                    <span className="flex items-center gap-1">
                      <Check className="w-3 h-3" /> Added
                    </span>
                  ) : (
                    '+ Add to Diagnosis'
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rationale / Notes */}
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Clinical Reasoning & Assessment Rationale
        </label>
        <textarea
          rows={2}
          value={data.notes}
          onChange={(e) => onChange({ ...data, notes: e.target.value })}
          placeholder="e.g. Bilateral nuclear sclerotic cataract causing progressive distance blur. TBUT reduction consistent with evaporative dry eye..."
          className="w-full text-sm p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
        />
      </div>
    </div>
  );
};

