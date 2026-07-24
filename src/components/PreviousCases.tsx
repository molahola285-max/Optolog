import React, { useState } from 'react';
import { OptometryCase } from '../types';
import { printReport, downloadDocx } from '../utils/exportUtils';
import {
  Search,
  FolderOpen,
  Edit,
  Copy,
  Trash2,
  Printer,
  FileSpreadsheet,
  FileText,
  Calendar,
  User,
  AlertTriangle,
  CheckSquare,
  Square,
  X,
  ShieldAlert,
} from 'lucide-react';

interface PreviousCasesProps {
  cases: OptometryCase[];
  onSelectCaseToEdit: (c: OptometryCase) => void;
  onDuplicateCase: (c: OptometryCase) => void;
  onDeleteCase: (id: string) => void;
  onDeleteMultipleCases?: (ids: string[]) => void;
  onClearAllCases?: () => void;
  onViewReport: (c: OptometryCase) => void;
}

export const PreviousCases: React.FC<PreviousCasesProps> = ({
  cases,
  onSelectCaseToEdit,
  onDuplicateCase,
  onDeleteCase,
  onDeleteMultipleCases,
  onClearAllCases,
  onViewReport,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Delete modal state
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    mode: 'single' | 'selected' | 'all';
    targetCase?: OptometryCase;
  }>({ isOpen: false, mode: 'single' });

  const filteredCases = cases.filter((c) => {
    const term = searchTerm.toLowerCase();
    const pNumber = (c.patient?.patientNumber || '').toLowerCase();
    const cc = (c.chiefComplaint?.mainComplaint || '').toLowerCase();
    const dxOD = (c.assessment?.OD || []).join(' ').toLowerCase();
    const dxOS = (c.assessment?.OS || []).join(' ').toLowerCase();
    const student = (c.patient?.studentName || '').toLowerCase();

    return (
      pNumber.includes(term) ||
      cc.includes(term) ||
      dxOD.includes(term) ||
      dxOS.includes(term) ||
      student.includes(term)
    );
  });

  const isAllSelected =
    filteredCases.length > 0 &&
    filteredCases.every((c) => selectedIds.includes(c.id));

  const toggleSelectAll = () => {
    if (isAllSelected) {
      const filteredSet = new Set(filteredCases.map((c) => c.id));
      setSelectedIds((prev) => prev.filter((id) => !filteredSet.has(id)));
    } else {
      const filteredSet = new Set(filteredCases.map((c) => c.id));
      setSelectedIds((prev) => Array.from(new Set([...prev, ...filteredSet])));
    }
  };

  const toggleSelectCard = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleOpenSingleDelete = (c: OptometryCase) => {
    setDeleteModal({
      isOpen: true,
      mode: 'single',
      targetCase: c,
    });
  };

  const handleOpenSelectedDelete = () => {
    if (selectedIds.length === 0) return;
    setDeleteModal({
      isOpen: true,
      mode: 'selected',
    });
  };

  const handleOpenClearAllDelete = () => {
    if (cases.length === 0) return;
    setDeleteModal({
      isOpen: true,
      mode: 'all',
    });
  };

  const confirmDeleteAction = () => {
    if (deleteModal.mode === 'single' && deleteModal.targetCase) {
      onDeleteCase(deleteModal.targetCase.id);
      setSelectedIds((prev) => prev.filter((id) => id !== deleteModal.targetCase?.id));
    } else if (deleteModal.mode === 'selected') {
      if (onDeleteMultipleCases) {
        onDeleteMultipleCases(selectedIds);
      } else {
        selectedIds.forEach((id) => onDeleteCase(id));
      }
      setSelectedIds([]);
    } else if (deleteModal.mode === 'all') {
      if (onClearAllCases) {
        onClearAllCases();
      } else {
        cases.forEach((c) => onDeleteCase(c.id));
      }
      setSelectedIds([]);
    }

    setDeleteModal({ isOpen: false, mode: 'single' });
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold shadow-md shadow-sky-600/20">
            <FolderOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Previous Cases ({cases.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage saved clinical logbook records, search patient histories, or delete patient records securely.
            </p>
          </div>
        </div>

        {/* Search bar */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search patient ID, diagnosis, CC..."
            className="w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {/* Toolbar & History Actions */}
      {cases.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSelectAll}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold hover:bg-slate-100 transition-colors"
            >
              {isAllSelected ? (
                <CheckSquare className="w-4 h-4 text-sky-500" />
              ) : (
                <Square className="w-4 h-4 text-slate-400" />
              )}
              <span>{isAllSelected ? 'Deselect All' : 'Select All'}</span>
            </button>

            {selectedIds.length > 0 && (
              <span className="text-slate-500 dark:text-slate-400 font-medium">
                {selectedIds.length} item{selectedIds.length > 1 ? 's' : ''} selected
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={handleOpenSelectedDelete}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold transition-colors shadow-sm"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Selected ({selectedIds.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleOpenClearAllDelete}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800/80 font-bold transition-colors"
              title="Delete all patient history from local logbook"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>Delete All History</span>
            </button>
          </div>
        </div>
      )}

      {/* Case list */}
      {filteredCases.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
          <FolderOpen className="w-10 h-10 text-slate-400 mx-auto" />
          <p className="font-bold text-slate-700 dark:text-slate-300">
            {searchTerm ? 'No matching cases found' : 'No saved cases yet'}
          </p>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {searchTerm
              ? 'Try searching by a different patient MRN or chief complaint term.'
              : 'Complete a Primary Eye Care examination form and click "Save Record" or "Generate Logbook" to store it here.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCases.map((c) => {
            const dateStr = c.patient?.date || (c.createdAt ? c.createdAt.split('T')[0] : 'Recent');
            const ccText = c.chiefComplaint?.mainComplaint || 'Routine Examination';
            const dxOD = (c.assessment?.OD || []).join(', ') || 'Unremarkable';
            const dxOS = (c.assessment?.OS || []).join(', ') || 'Unremarkable';
            const isSelected = selectedIds.includes(c.id);

            return (
              <div
                key={c.id}
                className={`p-4 sm:p-5 rounded-2xl transition-all space-y-3 flex flex-col justify-between border ${
                  isSelected
                    ? 'bg-sky-50/50 dark:bg-sky-950/20 border-sky-400 dark:border-sky-600 shadow-md'
                    : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-md'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSelectCard(c.id)}
                        className="text-slate-400 hover:text-sky-500 transition-colors"
                      >
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-sky-500" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                      <span className="font-extrabold text-sm text-sky-800 dark:text-sky-300 flex items-center gap-1.5">
                        <User className="w-4 h-4 text-sky-600" />
                        {c.patient.patientNumber || 'P-UNNAMED'}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {dateStr}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 italic">
                    "{ccText}"
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                    <div className="p-2 rounded-lg bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40">
                      <span className="font-bold text-sky-800 dark:text-sky-300 block">
                        OD Diagnosis
                      </span>
                      <span className="text-slate-700 dark:text-slate-300 truncate block">
                        {dxOD}
                      </span>
                    </div>

                    <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40">
                      <span className="font-bold text-emerald-800 dark:text-emerald-300 block">
                        OS Diagnosis
                      </span>
                      <span className="text-slate-700 dark:text-slate-300 truncate block">
                        {dxOS}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions toolbar */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-1 text-xs">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onViewReport(c)}
                      className="px-2.5 py-1.5 rounded-lg font-bold bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-1"
                    >
                      <FileText className="w-3.5 h-3.5" /> View
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectCaseToEdit(c)}
                      className="px-2.5 py-1.5 rounded-lg font-bold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 flex items-center gap-1 transition-colors"
                      title="Edit Case"
                    >
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDuplicateCase(c)}
                      className="px-2.5 py-1.5 rounded-lg font-bold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 flex items-center gap-1 transition-colors"
                      title="Duplicate Case Template"
                    >
                      <Copy className="w-3.5 h-3.5" /> Duplicate
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        printReport(
                          `Logbook_${c.patient.patientNumber}`,
                          c.generatedReport || 'No report generated yet.'
                        )
                      }
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                      title="Print / PDF"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadDocx(
                          `Logbook_${c.patient.patientNumber}`,
                          c.generatedReport || 'No report generated.'
                        )
                      }
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                      title="Export DOCX"
                    >
                      <FileSpreadsheet className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenSingleDelete(c)}
                      className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 hover:text-rose-600 transition-colors"
                      title="Delete Patient Record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirmation Modal for Patient Record Deletion */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4 text-slate-900 dark:text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold border border-rose-200 dark:border-rose-800">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base">
                    {deleteModal.mode === 'single'
                      ? 'Delete Patient Record'
                      : deleteModal.mode === 'selected'
                      ? `Delete ${selectedIds.length} Selected Records`
                      : 'Delete All Patient Data History'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Confirm patient data deletion
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDeleteModal({ isOpen: false, mode: 'single' })}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs leading-relaxed space-y-2 text-slate-600 dark:text-slate-300">
              {deleteModal.mode === 'single' && (
                <p>
                  Are you sure you want to permanently delete the clinical history record for patient{' '}
                  <strong className="text-rose-600 dark:text-rose-400 font-bold">
                    {deleteModal.targetCase?.patient?.patientNumber || 'P-UNNAMED'}
                  </strong>
                  ?
                </p>
              )}

              {deleteModal.mode === 'selected' && (
                <p>
                  Are you sure you want to permanently delete{' '}
                  <strong className="text-rose-600 dark:text-rose-400 font-bold">
                    {selectedIds.length}
                  </strong>{' '}
                  selected patient records from your clinical logbook?
                </p>
              )}

              {deleteModal.mode === 'all' && (
                <p>
                  <strong className="text-rose-600 dark:text-rose-400 font-bold">Warning:</strong>{' '}
                  This will permanently wipe all <strong className="font-bold">{cases.length}</strong> saved patient clinical records from your local storage.
                </p>
              )}

              <p className="p-3 bg-rose-50 dark:bg-rose-950/40 rounded-xl border border-rose-200 dark:border-rose-900/60 text-rose-800 dark:text-rose-300 font-medium text-[11px]">
                This action cannot be undone once confirmed.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteModal({ isOpen: false, mode: 'single' })}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteAction}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-lg shadow-rose-600/30 flex items-center gap-1.5 transition-all"
              >
                <Trash2 className="w-4 h-4" /> Permanently Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

