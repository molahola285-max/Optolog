import { OptometryCase } from '../types';

export function generateChiefComplaintParagraph(cc?: OptometryCase['chiefComplaint']): string {
  if (!cc || !cc.mainComplaint) {
    return 'The patient presented for a routine ocular examination without specific visual complaints.';
  }

  let eyeText = 'in both eyes';
  if (cc.eyeAffected === 'OD') eyeText = 'in the right eye (OD)';
  else if (cc.eyeAffected === 'OS') eyeText = 'in the left eye (OS)';

  let durationText = '';
  if (cc.durationValue) {
    const unit = cc.durationValue === '1' ? (cc.durationUnit || 'days').replace(/s$/, '') : (cc.durationUnit || 'days');
    durationText = ` for the past ${cc.durationValue} ${unit}`;
  }

  let triggerText = '';
  if ((cc.triggers || []).length > 0) {
    const list = cc.triggers.join(', ').toLowerCase();
    triggerText = `, which worsened during ${list}`;
  }

  let relievingText = '';
  if ((cc.relievingFactors || []).length > 0 && !cc.relievingFactors.includes('None')) {
    const list = cc.relievingFactors.join(', ').toLowerCase();
    relievingText = `. Symptoms were partially relieved by ${list}`;
  }

  let associatedText = '';
  if ((cc.associatedSymptoms || []).length > 0) {
    associatedText = `. Associated symptoms included ${cc.associatedSymptoms.join(', ').toLowerCase()}`;
  }

  let concernText = '';
  if (cc.patientConcern) {
    concernText = `. Patient expressed concern regarding ${cc.patientConcern}`;
  }

  return `The patient complained of ${cc.mainComplaint.toLowerCase()} ${eyeText}${durationText}${triggerText}${relievingText}${associatedText}${concernText}.`;
}

export function generateClinicalLogbookMarkdown(data: OptometryCase): string {
  const p: any = data?.patient || {};
  const cc: any = data?.chiefComplaint || {};
  const oh: any = data?.ocularHistory || {};
  const mh: any = data?.medicalHistory || {};
  const va: any = data?.visualAcuity || {};
  const rx: any = data?.refraction || {};
  const bv: any = data?.binocularVision || {};
  const ant: any = data?.anteriorSegment || {};
  const post: any = data?.posteriorSegment || {};
  const spec: any = data?.specialTests || {};
  const dx: any = data?.assessment || {};
  const mgmt: any = data?.management || {};
  const fu: any = data?.followUp || {};

  // Build Paragraph 1 (Demographics & History)
  const ageStr = p.age ? `${p.age}-year-old` : 'patient';
  const occStr = p.occupation ? p.occupation.toLowerCase() : 'patient';
  const genderStr = p.gender ? p.gender.toLowerCase() : 'patient';
  
  let mainCompStr = cc.mainComplaint ? cc.mainComplaint.toLowerCase() : 'routine visual examination';
  let eyeAffectedStr = cc.eyeAffected === 'OD' ? 'in the right eye' : cc.eyeAffected === 'OS' ? 'in the left eye' : 'in both eyes';
  let durationStr = cc.durationValue ? `for a ${cc.durationValue} ${cc.durationUnit || 'month'} history of ` : 'a history of ';
  let triggerStr = (cc.triggers || []).length > 0 ? ` aggravated by ${cc.triggers.join(', ').toLowerCase()}` : '';
  let relievingStr = (cc.relievingFactors || []).length > 0 && !cc.relievingFactors.includes('None') 
    ? ` and partially relieved by ${cc.relievingFactors.join(', ').toLowerCase()}` 
    : ' and was not relieved by self-treatment';

  let occHistoryStr = 'His ocular history was unremarkable except for presbyopia.';
  if (oh.spectacles?.wearerType && oh.spectacles.wearerType !== 'Non-wearer') {
    occHistoryStr = `The patient was a ${oh.spectacles.wearerType.toLowerCase()} spectacle wearer with no history of contact lens wear or ocular surgery.`;
  }

  let sysHistoryStr = 'His systemic history was unremarkable.';
  if ((mh.conditions || []).length > 0) {
    sysHistoryStr = `His systemic history was significant for ${mh.conditions.join(', ').toLowerCase()}.`;
  }

  const p1 = `A ${ageStr} ${occStr} ${genderStr} presented with ${durationStr}progressively ${mainCompStr} ${eyeAffectedStr}${triggerStr}${relievingStr}. ${occHistoryStr} ${sysHistoryStr}`;

  // Build Paragraph 2 (Clinical Examination Findings)
  const vaOD = va.OD?.aidedVA || va.OD?.unaidedVA || '6/9';
  const vaOS = va.OS?.aidedVA || va.OS?.unaidedVA || '6/6';
  const rxODStr = rx.subjective?.OD ? formatRx(rx.subjective.OD) : 'Plano DS';
  const rxOSStr = rx.subjective?.OS ? formatRx(rx.subjective.OS) : 'Plano DS';
  const bcvaOD = rx.subjective?.OD?.va || va.OD?.bcva || '6/6';
  const bcvaOS = rx.subjective?.OS?.va || va.OS?.bcva || '6/6';
  const nearVAStr = va.OD?.nearVA || 'N5';
  const addStr = rx.subjective?.OD?.add ? `+${rx.subjective.OD.add.toFixed(2)} D` : '+2.50 D';

  // Abnormal findings
  const abnormalAnterior = Object.values(ant).filter((f: any) => f?.status === 'red');
  const abnormalPosterior = Object.values(post).filter((f: any) => f?.status === 'red');
  const abnormalSpecial = Object.values(spec).filter((f: any) => f?.status === 'red');

  let antFindingsStr = 'Anterior segment examination revealed unremarkable findings in both eyes.';
  if (abnormalAnterior.length > 0) {
    const details = abnormalAnterior.map((item: any) => `${item.label || 'finding'}: ${item.notesOD || 'OD'} / ${item.notesOS || 'OS'}`).join('; ');
    antFindingsStr = `Anterior segment examination revealed ${details}.`;
  }

  let postFindingsStr = 'Posterior segment examination showed a healthy optic disc with healthy vessel architecture and intact maculae.';
  if (abnormalPosterior.length > 0) {
    const details = abnormalPosterior.map((item: any) => `${item.label || 'finding'}: ${item.notesOD || 'OD'} / ${item.notesOS || 'OS'}`).join('; ');
    postFindingsStr = `Posterior segment examination showed ${details}.`;
  }

  let specialFindingsStr = '';
  if (abnormalSpecial.length > 0) {
    const details = abnormalSpecial.map((item: any) => `${item.label || 'Special test'}: ${item.notesOD || 'OD'} / ${item.notesOS || 'OS'}`).join('; ');
    specialFindingsStr = ` Special diagnostic testing demonstrated ${details}.`;
  }

  const p2 = `Distance visual acuity with current correction was ${vaOD} in the right eye and ${vaOS} in the left eye. Subjective refraction (${rxODStr} OD, ${rxOSStr} OS) resulted in BCVA of ${bcvaOD} OD and ${bcvaOS} OS. Near visual acuity improved to ${nearVAStr} in both eyes with a ${addStr} near addition. ${antFindingsStr} ${postFindingsStr}${specialFindingsStr}`;

  // Build Paragraph 3 (Provisional Diagnoses, Management & Follow-Up)
  const dxODList = (dx.OD || []).concat(dx.customOD ? [dx.customOD] : []);
  const dxOSList = (dx.OS || []).concat(dx.customOS ? [dx.customOS] : []);
  const allDx = Array.from(new Set([...dxODList, ...dxOSList])).filter(Boolean);
  const dxStr = allDx.length > 0 ? allDx.join(', ').toLowerCase() : 'refractive error and age-related ocular changes';

  let mgmtStr = 'The patient was advised to update spectacle prescription for improved visual clarity.';
  if ((mgmt.options || []).length > 0) {
    mgmtStr = `Management included ${mgmt.options.join(', ').toLowerCase()}.`;
  }
  if (mgmt.customManagement) {
    mgmtStr += ` ${mgmt.customManagement}.`;
  }

  const referralStr = (mh.conditions || []).some((c: string) => c.toLowerCase().includes('diabet')) || abnormalPosterior.length > 0
    ? ' Due to clinical findings and systemic history, the patient was referred to an ophthalmologist for further evaluation.'
    : '';

  const tcaStr = fu.tcaDate || '6 months';
  const p3 = `The provisional diagnoses were ${dxStr}. ${mgmtStr}${referralStr} A follow-up appointment was scheduled in ${tcaStr} for reassessment of visual acuity, refraction, slit lamp examination, and fundus evaluation.`;

  return `# PRIMARY EYE CARE CLINICAL LOGBOOK
**Date:** ${p.date || new Date().toISOString().split('T')[0]} | **Patient ID:** ${p.patientNumber || 'P-LOGBOOK'}
**Student Optometrist:** ${p.studentName || 'Unassigned'} | **Supervisor:** ${p.supervisor || 'Unassigned'}

---

## CLINICAL CASE NARRATIVE

${p1}

${p2}

${p3}

---

## STRUCTURED EXAMINATION SUMMARY

| Examination | Right Eye (OD) | Left Eye (OS) |
| :--- | :--- | :--- |
| **Visual Acuity (VA)** | ${vaOD} | ${vaOS} |
| **Subjective Refraction** | ${rxODStr} (VA ${bcvaOD}) | ${rxOSStr} (VA ${bcvaOS}) |
| **Near Addition** | ${addStr} -> ${nearVAStr} | ${addStr} -> ${nearVAStr} |
| **Provisional Diagnosis** | ${(dx.OD || []).join(', ') || 'Refractive Error'} | ${(dx.OS || []).join(', ') || 'Refractive Error'} |

**Management Plan:**
${(mgmt.options || []).map((m: string) => `- ${m}`).join('\n') || '- Spectacle prescription update & routine hygiene advice'}
${mgmt.customManagement ? `- ${mgmt.customManagement}` : ''}
`;
}

function formatRx(rx?: { sphere?: number; cylinder?: number; axis?: number; add?: number }) {
  if (!rx) return 'Plano DS';
  const sphere = rx.sphere ?? 0;
  const cylinder = rx.cylinder ?? 0;
  const axis = rx.axis ?? 180;
  const sphStr = sphere >= 0 ? `+${sphere.toFixed(2)}` : sphere.toFixed(2);
  const cylStr = cylinder !== 0 ? ` / ${cylinder.toFixed(2)} x ${axis}°` : ' DS';
  const addStr = rx.add && rx.add > 0 ? ` (Add +${rx.add.toFixed(2)})` : '';
  return `${sphStr}${cylStr}${addStr}`;
}
