import React, { useState } from 'react';
import { ChiefComplaint, EyeAffected } from '../../types';
import { OCULAR_SYMPTOMS } from '../../data/symptomDatabase';
import { generateChiefComplaintParagraph } from '../../utils/historyGenerator';
import { OptionPickerWithLibrary } from '../common/OptionPickerWithLibrary';
import { saveCustomOption } from '../../utils/customLibrary';
import { Search, Sparkles, X, Activity, Plus } from 'lucide-react';

interface ChiefComplaintSectionProps {
  data: ChiefComplaint;
  onChange: (updated: ChiefComplaint) => void;
}

export const ChiefComplaintSection: React.FC<ChiefComplaintSectionProps> = ({
  data,
  onChange,
}) => {
  const [showSymptomModal, setShowSymptomModal] = useState(false);
  const [symptomSearch, setSymptomSearch] = useState('');
  const [targetFieldForSymptom, setTargetFieldForSymptom] = useState<'main' | 'associated'>('main');

  const triggersList = [
    'Reading',
    'Computer',
    'Phone',
    'Dim lighting',
    'Bright light',
    'Dust',
    'Wind',
    'Air conditioning',
    'Night driving',
  ];

  const relievingList = [
    'Rest',
    'Eye drops',
    'Closing eyes',
    'Medication',
    'None',
  ];

  const defaultAssociatedSymptoms = [
    'Eye strain',
    'Headache',
    'Photophobia',
    'Eye pain',
    'Gritty sensation',
    'Watery eyes',
    'Red eye',
    'Itching',
    'Floaters',
  ];

  const handleSelectSymptom = (sym: string) => {
    if (targetFieldForSymptom === 'main') {
      onChange({ ...data, mainComplaint: sym });
    } else {
      if (!data.associatedSymptoms.includes(sym)) {
        onChange({
          ...data,
          associatedSymptoms: [...data.associatedSymptoms, sym],
        });
      }
    }
    // Save chosen symptom to library as well
    saveCustomOption('associatedSymptoms', sym);
    setShowSymptomModal(false);
  };

  const liveParagraph = generateChiefComplaintParagraph(data);

  return (
    <div className="space-y-5">
      {/* Main Complaint & Symptom Library button */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
            Main Chief Complaint (CC)
          </label>
          <button
            type="button"
            onClick={() => {
              setTargetFieldForSymptom('main');
              setShowSymptomModal(true);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 bg-sky-50 dark:bg-sky-950/60 px-2.5 py-1 rounded-lg border border-sky-200 dark:border-sky-800 transition-colors"
          >
            <Search className="w-3.5 h-3.5" /> Symptom Library
          </button>
        </div>
        <input
          type="text"
          value={data.mainComplaint}
          onChange={(e) => onChange({ ...data, mainComplaint: e.target.value })}
          placeholder="e.g. Gradual blurred distance vision, burning sensation..."
          className="w-full text-sm font-medium px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
        />
      </div>

      {/* Eye Affected & Duration */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {/* Eye Affected */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Eye Affected
          </label>
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            {(['OD', 'OS', 'BE'] as EyeAffected[]).map((eye) => (
              <button
                key={eye}
                type="button"
                onClick={() => onChange({ ...data, eyeAffected: eye })}
                className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                  data.eyeAffected === eye
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {eye === 'BE' ? 'Both (BE)' : eye}
              </button>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Duration
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="1"
              value={data.durationValue}
              onChange={(e) => onChange({ ...data, durationValue: e.target.value })}
              placeholder="1"
              className="w-20 text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-bold text-center"
            />
            <select
              value={data.durationUnit}
              onChange={(e) =>
                onChange({ ...data, durationUnit: e.target.value as any })
              }
              className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold"
            >
              <option value="days">Day(s)</option>
              <option value="weeks">Week(s)</option>
              <option value="months">Month(s)</option>
              <option value="years">Year(s)</option>
            </select>
          </div>
        </div>

        {/* Severity score slider */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Severity Score
            </label>
            <span className="text-xs font-extrabold text-sky-600 dark:text-sky-400">
              {data.severityScore} / 10
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            value={data.severityScore}
            onChange={(e) =>
              onChange({ ...data, severityScore: parseInt(e.target.value) || 0 })
            }
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-600"
          />
        </div>
      </div>

      {/* Associated Symptoms with OptionPickerWithLibrary & Symptoms Library Button */}
      <div>
        <OptionPickerWithLibrary
          category="associatedSymptoms"
          defaultOptions={defaultAssociatedSymptoms}
          selectedOptions={data.associatedSymptoms}
          onChange={(val) => onChange({ ...data, associatedSymptoms: val })}
          label="Associated Ocular & Visual Symptoms"
          colorTheme="indigo"
          placeholder="e.g. Halos around lights, Double vision, Eyelid twitching..."
          extraAction={
            <button
              type="button"
              onClick={() => {
                setTargetFieldForSymptom('associated');
                setShowSymptomModal(true);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <Search className="w-3 h-3" /> Browse Symptoms Library
            </button>
          }
        />
      </div>

      {/* Triggers / Worsening Factors */}
      <div>
        <OptionPickerWithLibrary
          category="triggers"
          defaultOptions={triggersList}
          selectedOptions={data.triggers}
          onChange={(val) => onChange({ ...data, triggers: val })}
          label="Trigger / Worsening Factors"
          colorTheme="amber"
          placeholder="e.g. Prolonged screen time, Fluorescent lighting..."
        />
      </div>

      {/* Relieving Factors */}
      <div>
        <OptionPickerWithLibrary
          category="relieving"
          defaultOptions={relievingList}
          selectedOptions={data.relievingFactors}
          onChange={(val) => onChange({ ...data, relievingFactors: val })}
          label="Relieving Factors"
          colorTheme="emerald"
          placeholder="e.g. Warm compress, Cold water rinse..."
        />
      </div>

      {/* Patient Concern */}
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
          Patient Concern / Specific Goals
        </label>
        <input
          type="text"
          value={data.patientConcern}
          onChange={(e) => onChange({ ...data, patientConcern: e.target.value })}
          placeholder="e.g. Worried about glaucoma because mother had it, needs clear vision for driving"
          className="w-full text-sm px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
        />
      </div>

      {/* LIVE NATURAL HISTORY PARAGRAPH PREVIEW */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-sky-50 to-indigo-50 dark:from-slate-800/60 dark:to-slate-900/60 border border-sky-200 dark:border-sky-800/60 space-y-2">
        <div className="flex items-center gap-1.5 text-sky-800 dark:text-sky-300 font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" /> Auto-Generated Clinical History Paragraph
        </div>
        <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 italic font-serif leading-relaxed">
          "{liveParagraph}"
        </p>
      </div>

      {/* Searchable Symptom Library Modal */}
      {showSymptomModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-sky-600" />
                <h3 className="font-bold text-slate-900 dark:text-white">
                  Ocular Symptom Database ({targetFieldForSymptom === 'main' ? 'Main Chief Complaint' : 'Associated Symptoms'})
                </h3>
              </div>
              <button
                onClick={() => setShowSymptomModal(false)}
                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <input
                type="text"
                value={symptomSearch}
                onChange={(e) => setSymptomSearch(e.target.value)}
                placeholder="Search symptoms (e.g. diplopia, photophobia, gritty)..."
                className="w-full text-sm px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="p-4 overflow-y-auto space-y-4 flex-1">
              {OCULAR_SYMPTOMS.map((cat) => {
                const filtered = cat.symptoms.filter((s) =>
                  s.toLowerCase().includes(symptomSearch.toLowerCase())
                );
                if (filtered.length === 0) return null;

                return (
                  <div key={cat.category}>
                    <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                      {cat.category}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {filtered.map((symptom) => (
                        <button
                          key={symptom}
                          type="button"
                          onClick={() => handleSelectSymptom(symptom)}
                          className="text-xs px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-sky-100 dark:bg-slate-800 dark:hover:bg-sky-900/40 text-slate-800 dark:text-slate-200 hover:text-sky-800 dark:hover:text-sky-200 border border-slate-200 dark:border-slate-700 transition-colors text-left"
                        >
                          + {symptom}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

