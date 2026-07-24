import React from 'react';
import { OptometryCase } from '../../types';
import { FileText, User, MessageSquare, Eye, Activity, Maximize2, Glasses, Compass, Stethoscope, Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

interface FilledCaseSummaryNoteListProps {
  caseData: OptometryCase;
}

export const FilledCaseSummaryNoteList: React.FC<FilledCaseSummaryNoteListProps> = ({ caseData }) => {
  const {
    patient,
    chiefComplaint,
    ocularHistory,
    medicalHistory,
    visualAcuity,
    refraction,
    binocularVision,
    assessment,
    management,
    followUp,
  } = caseData;

  const pinholeTestLabel = visualAcuity?.pinholeTestType || 'Pinhole (PH)';

  return (
    <div className="mt-8 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              Live Filled Clinical Note Summary
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Overall simple note list preview of all data filled into this case logbook
            </p>
          </div>
        </div>

        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" /> Real-time Sync
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
        {/* Patient Details */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-sky-700 dark:text-sky-400 border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <User className="w-3.5 h-3.5" /> 1. Patient Profile
          </div>
          <ul className="space-y-1 text-slate-700 dark:text-slate-300">
            <li><strong className="text-slate-900 dark:text-slate-100">MRN/Name:</strong> {patient.patientNumber || 'Not entered'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Age/Gender:</strong> {patient.age ? `${patient.age} y/o` : '-'} {patient.gender ? `• ${patient.gender}` : ''}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Occupation:</strong> {patient.occupation || 'N/A'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Exam Date:</strong> {patient.date || new Date().toISOString().split('T')[0]}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Student & Sup:</strong> {patient.studentName || 'Student'} {patient.supervisor ? `(Sup: ${patient.supervisor})` : ''}</li>
          </ul>
        </div>

        {/* Chief Complaint */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-indigo-700 dark:text-indigo-400 border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <MessageSquare className="w-3.5 h-3.5" /> 2. Chief Complaint
          </div>
          <ul className="space-y-1 text-slate-700 dark:text-slate-300">
            <li><strong className="text-slate-900 dark:text-slate-100">Complaint:</strong> {chiefComplaint.mainComplaint || 'None specified'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Eye Affected:</strong> {chiefComplaint.eyeAffected || 'BE'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Duration:</strong> {chiefComplaint.durationValue ? `${chiefComplaint.durationValue} ${chiefComplaint.durationUnit}` : 'N/A'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Severity:</strong> {chiefComplaint.severityScore}/10</li>
            {chiefComplaint.triggers?.length > 0 && (
              <li><strong className="text-slate-900 dark:text-slate-100">Triggers:</strong> {chiefComplaint.triggers.join(', ')}</li>
            )}
          </ul>
        </div>

        {/* Medical & Ocular History */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <Activity className="w-3.5 h-3.5" /> 3. Medical & Ocular History
          </div>
          <ul className="space-y-1 text-slate-700 dark:text-slate-300">
            <li><strong className="text-slate-900 dark:text-slate-100">Spectacles:</strong> {ocularHistory.spectacles?.wearerType || 'None'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Contact Lens:</strong> {ocularHistory.contactLens?.isUser === 'Yes' ? `${ocularHistory.contactLens.lensType || 'User'}` : 'Non-user'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Systemic Conditions:</strong> {medicalHistory.conditions?.length ? medicalHistory.conditions.join(', ') : 'Nil reported'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Allergies:</strong> {medicalHistory.allergies?.length ? medicalHistory.allergies.join(', ') : 'NKDA'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Meds:</strong> {medicalHistory.systemicMedications || 'None'}</li>
          </ul>
        </div>

        {/* Visual Acuity */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400 border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <Maximize2 className="w-3.5 h-3.5" /> 4. Visual Acuity
          </div>
          <div className="grid grid-cols-2 gap-2 text-slate-700 dark:text-slate-300">
            <div>
              <p className="font-bold text-sky-600 dark:text-sky-400">Right Eye (OD)</p>
              <p>Unaided: {visualAcuity.OD?.unaidedVA || '-'}</p>
              <p>{pinholeTestLabel}: {visualAcuity.OD?.pinholeVA || '-'}</p>
              <p>Aided: {visualAcuity.OD?.aidedVA || '-'}</p>
              <p>Near: {visualAcuity.OD?.nearVA || '-'}</p>
            </div>
            <div>
              <p className="font-bold text-emerald-600 dark:text-emerald-400">Left Eye (OS)</p>
              <p>Unaided: {visualAcuity.OS?.unaidedVA || '-'}</p>
              <p>{pinholeTestLabel}: {visualAcuity.OS?.pinholeVA || '-'}</p>
              <p>Aided: {visualAcuity.OS?.aidedVA || '-'}</p>
              <p>Near: {visualAcuity.OS?.nearVA || '-'}</p>
            </div>
          </div>
        </div>

        {/* Refraction */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-400 border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <Glasses className="w-3.5 h-3.5" /> 5. Refraction (Rx)
          </div>
          <div className="space-y-1.5 text-slate-700 dark:text-slate-300">
            <div>
              <strong className="text-slate-900 dark:text-slate-100">Subjective OD:</strong>{' '}
              {refraction?.subjective?.OD?.sphere ? `${refraction.subjective.OD.sphere > 0 ? '+' : ''}${refraction.subjective.OD.sphere.toFixed(2)}` : '0.00'}{' '}
              / {refraction?.subjective?.OD?.cylinder ? `${refraction.subjective.OD.cylinder.toFixed(2)}` : '0.00'} x {refraction?.subjective?.OD?.axis || 180}°{' '}
              {refraction?.subjective?.OD?.add ? `(Add +${refraction.subjective.OD.add.toFixed(2)})` : ''} [VA: {refraction?.subjective?.OD?.va || '6/6'}]
            </div>
            <div>
              <strong className="text-slate-900 dark:text-slate-100">Subjective OS:</strong>{' '}
              {refraction?.subjective?.OS?.sphere ? `${refraction.subjective.OS.sphere > 0 ? '+' : ''}${refraction.subjective.OS.sphere.toFixed(2)}` : '0.00'}{' '}
              / {refraction?.subjective?.OS?.cylinder ? `${refraction.subjective.OS.cylinder.toFixed(2)}` : '0.00'} x {refraction?.subjective?.OS?.axis || 180}°{' '}
              {refraction?.subjective?.OS?.add ? `(Add +${refraction.subjective.OS.add.toFixed(2)})` : ''} [VA: {refraction?.subjective?.OS?.va || '6/6'}]
            </div>
          </div>
        </div>

        {/* Binocular Vision */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-purple-700 dark:text-purple-400 border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <Compass className="w-3.5 h-3.5" /> 6. Binocular & Motility
          </div>
          <ul className="space-y-1 text-slate-700 dark:text-slate-300">
            <li><strong className="text-slate-900 dark:text-slate-100">NPC / NPA:</strong> {binocularVision.npc || 'Normal'} / {binocularVision.npa || 'Normal'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Phoria (Dist/Near):</strong> {binocularVision.phoriaDistance || 'Ortho'} / {binocularVision.phoriaNear || 'Ortho'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Stereoacuity:</strong> {binocularVision.stereoacuity || 'Normal'}</li>
          </ul>
        </div>

        {/* Assessment & Diagnosis */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-sky-700 dark:text-sky-400 border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <Stethoscope className="w-3.5 h-3.5" /> 7. Assessment & Diagnoses
          </div>
          <div className="space-y-1 text-slate-700 dark:text-slate-300">
            <p><strong className="text-slate-900 dark:text-slate-100">OD:</strong> {assessment.OD?.length ? assessment.OD.join(', ') : 'No primary diagnosis entered'} {assessment.customOD ? `(${assessment.customOD})` : ''}</p>
            <p><strong className="text-slate-900 dark:text-slate-100">OS:</strong> {assessment.OS?.length ? assessment.OS.join(', ') : 'No primary diagnosis entered'} {assessment.customOS ? `(${assessment.customOS})` : ''}</p>
            {assessment.notes && <p className="italic text-[11px] text-slate-500">"{assessment.notes}"</p>}
          </div>
        </div>

        {/* Management & Plan */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400 border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <Briefcase className="w-3.5 h-3.5" /> 8. Management Plan
          </div>
          <ul className="space-y-1 text-slate-700 dark:text-slate-300">
            <li><strong className="text-slate-900 dark:text-slate-100">Actions:</strong> {management.options?.length ? management.options.join(', ') : 'None selected'}</li>
            {management.customManagement && <li><strong className="text-slate-900 dark:text-slate-100">Notes:</strong> {management.customManagement}</li>}
          </ul>
        </div>

        {/* Follow-Up Schedule */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-orange-700 dark:text-orange-400 border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <Calendar className="w-3.5 h-3.5" /> 9. Follow-Up (TCA)
          </div>
          <ul className="space-y-1 text-slate-700 dark:text-slate-300">
            <li><strong className="text-slate-900 dark:text-slate-100">TCA Timeframe:</strong> {followUp.tcaDate || 'PRN / As needed'}</li>
            <li><strong className="text-slate-900 dark:text-slate-100">Pending Investigations:</strong> {followUp.furtherInvestigations?.length ? followUp.furtherInvestigations.join(', ') : 'None'}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
