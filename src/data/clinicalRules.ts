import { DDxSuggestion, OptometryCase } from '../types';

export const DIAGNOSIS_SMART_EXPANSIONS: Record<
  string,
  { anterior?: string[]; posterior?: string[]; special?: string[] }
> = {
  'Dry Eye Disease': {
    anterior: ['tbut', 'tearMeniscus', 'staining', 'lidsLashes'],
    special: ['iop'],
  },
  Cataract: {
    anterior: ['lens'],
    posterior: ['opticDisc'],
  },
  'Diabetic Retinopathy': {
    posterior: ['retina', 'bloodVessel', 'macula'],
    special: ['oct', 'fundusPhoto'],
  },
  Glaucoma: {
    posterior: ['opticDisc', 'cupDiscRatio', 'isntRule'],
    special: ['iop', 'hvf', 'oct'],
  },
  AMD: {
    posterior: ['macula'],
    special: ['amsler', 'oct', 'fundusPhoto'],
  },
  'Allergic Conjunctivitis': {
    anterior: ['lidsLashes', 'conjunctiva', 'staining'],
  },
  Presbyopia: {
    special: ['pupil'],
  },
  Keratoconus: {
    anterior: ['cornea', 'staining'],
  },
};

export function computeDifferentialDiagnoses(data: OptometryCase): DDxSuggestion[] {
  const suggestions: DDxSuggestion[] = [];
  const cc = data.chiefComplaint;
  const ccText = (
    cc.mainComplaint +
    ' ' +
    cc.associatedSymptoms.join(' ') +
    ' ' +
    cc.patientConcern
  ).toLowerCase();

  const anterior = data.anteriorSegment;
  const posterior = data.posteriorSegment;
  const special = data.specialTests;

  // Rule 1: Itching + papillae/conjunctiva
  if (
    ccText.includes('itch') ||
    anterior.conjunctiva?.notesOD.toLowerCase().includes('papillae') ||
    anterior.conjunctiva?.notesOS.toLowerCase().includes('papillae')
  ) {
    suggestions.push({
      id: 'ddx-allergic',
      condition: 'Allergic Conjunctivitis',
      reasoning: 'Ocular itching with conjunctival papillae/hyperemia detected.',
      eye: cc.eyeAffected,
      confirmed: false,
    });
  }

  // Rule 2: Burning + dryness + low TBUT
  if (
    ccText.includes('burn') ||
    ccText.includes('dry') ||
    ccText.includes('gritty') ||
    anterior.tbut?.status === 'red' ||
    anterior.tearMeniscus?.status === 'red'
  ) {
    suggestions.push({
      id: 'ddx-dryeye',
      condition: 'Dry Eye Disease / Evaporative Dry Eye',
      reasoning: 'Burning, gritty sensation combined with reduced TBUT or abnormal tear meniscus.',
      eye: cc.eyeAffected,
      confirmed: false,
    });
  }

  // Rule 3: Floaters + flashes
  if (
    ccText.includes('floater') ||
    ccText.includes('flash') ||
    ccText.includes('photopsia')
  ) {
    suggestions.push({
      id: 'ddx-pvd',
      condition: 'Posterior Vitreous Detachment (PVD) / Retinal Tear',
      reasoning: 'New onset photopsia (flashes) and floaters require careful peripheral retinal examination.',
      eye: cc.eyeAffected,
      confirmed: false,
    });
  }

  // Rule 4: Curtain vision
  if (ccText.includes('curtain') || ccText.includes('shadow')) {
    suggestions.push({
      id: 'ddx-rd',
      condition: 'Retinal Detachment (RD)',
      reasoning: 'Symptom of curtain over vision or peripheral field loss suggests possible rhegmatogenous RD.',
      eye: cc.eyeAffected,
      confirmed: false,
    });
  }

  // Rule 5: Gradual blur + lens abnormality
  if (
    (ccText.includes('blur') || ccText.includes('gradual')) &&
    (anterior.lens?.status === 'red' || anterior.lens?.notesOD.toLowerCase().includes('ns') || anterior.lens?.notesOS.toLowerCase().includes('ns'))
  ) {
    suggestions.push({
      id: 'ddx-cataract',
      condition: 'Nuclear Sclerotic / Cortical Cataract',
      reasoning: 'Gradual distance/near visual decline associated with lenticular opacities.',
      eye: cc.eyeAffected,
      confirmed: false,
    });
  }

  // Rule 6: Diabetes + exudates / hemorrhages
  if (
    data.medicalHistory.conditions.includes('Diabetes') ||
    posterior.retina?.notesOD.toLowerCase().includes('exudate') ||
    posterior.retina?.notesOS.toLowerCase().includes('exudate') ||
    posterior.retina?.notesOD.toLowerCase().includes('hemorrhage')
  ) {
    suggestions.push({
      id: 'ddx-dr',
      condition: 'Diabetic Retinopathy (NPDR / PDR)',
      reasoning: 'Systemic diabetes mellitus with observed microvascular retinal changes (exudates/hemorrhages).',
      eye: cc.eyeAffected,
      confirmed: false,
    });
  }

  // Rule 7: Distorted vision / metamorphopsia + macula
  if (
    ccText.includes('wavy') ||
    ccText.includes('metamorphopsia') ||
    ccText.includes('distort') ||
    posterior.macula?.status === 'red' ||
    special.amsler?.status === 'red'
  ) {
    suggestions.push({
      id: 'ddx-macula',
      condition: 'Age-related Macular Degeneration (AMD) / Maculopathy',
      reasoning: 'Metamorphopsia or abnormal Amsler grid findings with macular changes.',
      eye: cc.eyeAffected,
      confirmed: false,
    });
  }

  // Rule 8: Pain + red eye + photophobia
  if (
    ccText.includes('pain') &&
    (ccText.includes('red') || ccText.includes('photophobia'))
  ) {
    suggestions.push({
      id: 'ddx-red-eye',
      condition: 'Acute Anterior Uveitis / Microbial Keratitis / AACG',
      reasoning: 'Ocular pain accompanied by redness and photophobia indicates deep anterior segment inflammation.',
      eye: cc.eyeAffected,
      confirmed: false,
    });
  }

  // Rule 9: Diplopia
  if (ccText.includes('diplopia') || ccText.includes('double')) {
    suggestions.push({
      id: 'ddx-diplopia',
      condition: 'Decompensated Phoria / Strabismus / Cranial Nerve Palsy',
      reasoning: 'Diplopia reported; evaluate motor alignment, extraocular movements, and cover test.',
      eye: cc.eyeAffected,
      confirmed: false,
    });
  }

  // Filter duplicate suggestions
  const uniqueMap = new Map<string, DDxSuggestion>();
  for (const s of suggestions) {
    uniqueMap.set(s.condition, s);
  }

  return Array.from(uniqueMap.values());
}
