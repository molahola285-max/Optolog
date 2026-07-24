import React, { useState } from 'react';
import { Eye, Check, Sparkles, FileText, RotateCcw, AlertTriangle } from 'lucide-react';

export const ContactLensModule: React.FC = () => {
  const [lensType, setLensType] = useState('Soft Spherical');
  const [brand, setBrand] = useState('');
  const [wearingSchedule, setWearingSchedule] = useState('Daily Disposable');
  const [bcOD, setBcOD] = useState('8.6');
  const [bcOS, setBcOS] = useState('8.6');
  const [diaOD, setDiaOD] = useState('14.2');
  const [diaOS, setDiaOS] = useState('14.2');
  const [pwrOD, setPwrOD] = useState('-2.50');
  const [pwrOS, setPwrOS] = useState('-2.25');
  const [fitCentration, setFitCentration] = useState('Centered OU');
  const [fitMovement, setFitMovement] = useState('Good 0.5mm push-up test');
  const [fitCoverage, setFitCoverage] = useState('Full corneal coverage');
  const [overRxOD, setOverRxOD] = useState('Plano (6/6)');
  const [overRxOS, setOverRxOS] = useState('Plano (6/6)');
  const [careSystem, setCareSystem] = useState('Multipurpose Solution');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const generatedCLReport = `CONTACT LENS CLINIC EXAMINATION RECORD
Date: ${new Date().toISOString().split('T')[0]}
Lens Modality: ${lensType} (${brand || 'Generic'}) | Schedule: ${wearingSchedule}

LENS PARAMETERS & FIT ASSESSMENT:
- Right Eye (OD): BC ${bcOD} | DIA ${diaOD} | Power ${pwrOD} -> Over-Rx: ${overRxOD}
- Left Eye (OS): BC ${bcOS} | DIA ${diaOS} | Power ${pwrOS} -> Over-Rx: ${overRxOS}

FIT EVALUATION:
- Centration: ${fitCentration}
- Movement: ${fitMovement}
- Coverage: ${fitCoverage}

CARE SYSTEM & INSTRUCTIONS:
- Solution System: ${careSystem}
- Patient Education & Notes: ${notes || 'Standard contact lens hygiene advised. No sleeping in lenses.'}
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCLReport);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Contact Lens Clinic Assessment
              </h2>
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                Under Development
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Specialized module for fitting, over-refraction, and follow-up evaluation
            </p>
          </div>
        </div>
      </div>

      {/* Under Development Notice Banner */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 dark:border-amber-500/20 text-slate-800 dark:text-amber-200 flex items-start gap-3">
        <div className="p-2 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Module Under Development
            </h3>
            <span className="px-2 py-0.2 text-[9px] font-extrabold rounded-md bg-amber-500 text-slate-950">
              FEATURE PREVIEW
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-amber-200/90 leading-relaxed">
            This Contact Lens Clinic module is currently under active development. Additional tools including automated keratometry-to-base-curve conversion, RGP fitting calculators, and toric alignment guides are currently being refined.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Form Column */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Lens Type / Design
              </label>
              <select
                value={lensType}
                onChange={(e) => setLensType(e.target.value)}
                className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <option value="Soft Spherical">Soft Spherical</option>
                <option value="Soft Toric">Soft Toric</option>
                <option value="RGP (Rigid Gas Permeable)">RGP (Rigid Gas Permeable)</option>
                <option value="Multifocal">Multifocal</option>
                <option value="Ortho-K">Ortho-K</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Wearing Schedule
              </label>
              <select
                value={wearingSchedule}
                onChange={(e) => setWearingSchedule(e.target.value)}
                className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <option value="Daily Disposable">Daily Disposable</option>
                <option value="Monthly Replacement">Monthly Replacement</option>
                <option value="Fortnightly">Fortnightly</option>
                <option value="Extended Wear">Extended Wear</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Brand / Manufacturer
            </label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g. Acuvue Oasys, Biofinity, Dailies Total 1"
              className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          {/* OD Parameters */}
          <div className="p-3.5 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/40 dark:bg-sky-950/20 space-y-2">
            <span className="font-bold text-xs text-sky-900 dark:text-sky-300 block border-b border-sky-200 dark:border-sky-900 pb-1">
              OD Lens Parameters
            </span>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <label className="block text-[10px] text-slate-500">BC</label>
                <input
                  type="text"
                  value={bcOD}
                  onChange={(e) => setBcOD(e.target.value)}
                  className="w-full p-1.5 rounded-lg border bg-white dark:bg-slate-800 text-center font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500">DIA</label>
                <input
                  type="text"
                  value={diaOD}
                  onChange={(e) => setDiaOD(e.target.value)}
                  className="w-full p-1.5 rounded-lg border bg-white dark:bg-slate-800 text-center font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500">Power</label>
                <input
                  type="text"
                  value={pwrOD}
                  onChange={(e) => setPwrOD(e.target.value)}
                  className="w-full p-1.5 rounded-lg border bg-white dark:bg-slate-800 text-center font-bold text-sky-700 dark:text-sky-300"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-slate-500">Over-Refraction OD</label>
              <input
                type="text"
                value={overRxOD}
                onChange={(e) => setOverRxOD(e.target.value)}
                className="w-full text-xs p-1.5 rounded-lg border bg-white dark:bg-slate-800"
              />
            </div>
          </div>

          {/* OS Parameters */}
          <div className="p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-2">
            <span className="font-bold text-xs text-emerald-900 dark:text-emerald-300 block border-b border-emerald-200 dark:border-emerald-900 pb-1">
              OS Lens Parameters
            </span>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <label className="block text-[10px] text-slate-500">BC</label>
                <input
                  type="text"
                  value={bcOS}
                  onChange={(e) => setBcOS(e.target.value)}
                  className="w-full p-1.5 rounded-lg border bg-white dark:bg-slate-800 text-center font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500">DIA</label>
                <input
                  type="text"
                  value={diaOS}
                  onChange={(e) => setDiaOS(e.target.value)}
                  className="w-full p-1.5 rounded-lg border bg-white dark:bg-slate-800 text-center font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500">Power</label>
                <input
                  type="text"
                  value={pwrOS}
                  onChange={(e) => setPwrOS(e.target.value)}
                  className="w-full p-1.5 rounded-lg border bg-white dark:bg-slate-800 text-center font-bold text-emerald-700 dark:text-emerald-300"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-slate-500">Over-Refraction OS</label>
              <input
                type="text"
                value={overRxOS}
                onChange={(e) => setOverRxOS(e.target.value)}
                className="w-full text-xs p-1.5 rounded-lg border bg-white dark:bg-slate-800"
              />
            </div>
          </div>

          {/* Fit Assessment */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Slit Lamp Fit Assessment
            </label>
            <input
              type="text"
              value={fitCentration}
              onChange={(e) => setFitCentration(e.target.value)}
              placeholder="Centration (e.g. Centered OU)"
              className="w-full text-xs p-2 rounded-lg border bg-white dark:bg-slate-800"
            />
            <input
              type="text"
              value={fitMovement}
              onChange={(e) => setFitMovement(e.target.value)}
              placeholder="Movement on blink & push-up test"
              className="w-full text-xs p-2 rounded-lg border bg-white dark:bg-slate-800"
            />
          </div>
        </div>

        {/* Right Output Preview Column */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 space-y-3 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-xs text-indigo-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Live Contact Lens Record
              </span>
              <button
                onClick={handleCopy}
                className="text-xs px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-colors flex items-center gap-1"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed text-slate-300">
              {generatedCLReport}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
