import React, { useState } from 'react';
import { OptometryCase } from '../types';
import { printReport, downloadDocx, copyToClipboard } from '../utils/exportUtils';
import {
  X,
  Printer,
  FileSpreadsheet,
  Copy,
  Check,
  Save,
  Sparkles,
  FileText,
  AlertCircle,
} from 'lucide-react';

interface ReportViewerModalProps {
  caseData: OptometryCase;
  reportMarkdown: string;
  isGeneratingAI: boolean;
  onRegenerateAI: () => void;
  onSaveCase: (updatedCase: OptometryCase) => void;
  onClose: () => void;
}

export const ReportViewerModal: React.FC<ReportViewerModalProps> = ({
  caseData,
  reportMarkdown,
  isGeneratingAI,
  onRegenerateAI,
  onSaveCase,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(reportMarkdown);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSave = () => {
    const updated = {
      ...caseData,
      generatedReport: reportMarkdown,
      updatedAt: new Date().toISOString(),
    };
    onSaveCase(updated);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handlePrint = () => {
    printReport(`Logbook_${caseData.patient.patientNumber || 'Case'}`, reportMarkdown);
  };

  const handleDocx = () => {
    downloadDocx(
      `Optometry_Logbook_${caseData.patient.patientNumber || 'Record'}`,
      reportMarkdown
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-md">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">
                Generated Clinical Logbook Report
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                University-Level Primary Eye Care Write-Up
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-slate-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="p-3 bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {/* Copy */}
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy Text
                </>
              )}
            </button>

            {/* Print / PDF */}
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-sky-600" /> Print / Export PDF
            </button>

            {/* DOCX */}
            <button
              onClick={handleDocx}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-indigo-600" /> Export DOCX
            </button>

            {/* Save Case */}
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              {isSaved ? 'Saved to Cases!' : 'Save Record'}
            </button>
          </div>

          {/* Regenerate */}
          <button
            onClick={onRegenerateAI}
            disabled={isGeneratingAI}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-xs hover:opacity-90 transition-all disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isGeneratingAI ? 'Formatting...' : 'Re-Generate Report'}
          </button>
        </div>

        {/* Report Content Box */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 font-sans text-slate-800 dark:text-slate-200 text-sm leading-relaxed space-y-4 bg-white dark:bg-slate-900">
          {isGeneratingAI ? (
            <div className="flex flex-col items-center justify-center py-16 space-y-3 text-center">
              <Sparkles className="w-8 h-8 text-sky-600 animate-spin" />
              <p className="font-bold text-slate-700 dark:text-slate-200">
                AI is synthesizing clinical logbook report...
              </p>
              <p className="text-xs text-slate-500 max-w-md">
                Combining history, refraction, OD/OS abnormal findings, and management into university-level clinical paragraphs.
              </p>
            </div>
          ) : (
            <div className="prose dark:prose-invert max-w-none prose-headings:font-bold prose-h1:text-xl prose-h2:text-base prose-h2:text-sky-800 dark:prose-h2:text-sky-300 prose-h3:text-sm prose-td:p-2 prose-th:p-2 whitespace-pre-wrap font-sans">
              {reportMarkdown}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-sky-500" />
            Only abnormal findings are expanded; normal findings are synthesized as unremarkable OU.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl font-bold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-300 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
