export interface SymptomCategory {
  category: string;
  symptoms: string[];
}

export const OCULAR_SYMPTOMS: SymptomCategory[] = [
  {
    category: 'Vision Symptoms',
    symptoms: [
      'Blurred vision distance',
      'Blurred vision near',
      'Reduced vision',
      'Sudden vision loss',
      'Gradual vision loss',
      'Fluctuating vision',
      'Diplopia',
      'Ghosting/shadow vision',
      'Metamorphopsia',
      'Wavy lines',
      'Scotoma',
      'Tunnel vision',
      'Poor night vision',
      'Glare',
      'Halos',
      'Starbursts',
      'Photophobia',
      'Poor contrast sensitivity',
      'Difficulty reading',
      'Difficulty focusing',
      'Colour vision changes',
      'Oscillopsia',
    ],
  },
  {
    category: 'Comfort Symptoms',
    symptoms: [
      'Eye strain',
      'Headache',
      'Eye pain',
      'Sharp pain',
      'Dull ache',
      'Pain on eye movement',
      'Foreign body sensation',
      'Gritty sensation',
      'Burning',
      'Stinging',
      'Itching',
      'Dryness',
      'Visual fatigue',
    ],
  },
  {
    category: 'Ocular Surface Symptoms',
    symptoms: [
      'Excessive tearing',
      'Watery eyes',
      'Mucous discharge',
      'Pus discharge',
      'Sticky eyelids',
      'Red eye',
      'Swollen eyelids',
      'Heavy eyelids',
      'Eye rubbing',
      'Contact lens discomfort',
    ],
  },
  {
    category: 'Other Symptoms',
    symptoms: [
      'Floaters',
      'Flashes',
      'Curtain over vision',
      'Intermittent eye deviation',
      'Ptosis',
      'Eyelid twitching',
    ],
  },
];

export const DIAGNOSIS_OPTIONS = [
  'Dry Eye Disease',
  'Myopia',
  'Hyperopia',
  'Astigmatism',
  'Presbyopia',
  'Cataract',
  'Glaucoma',
  'Diabetic Retinopathy',
  'AMD',
  'Amblyopia',
  'Exotropia',
  'Esotropia',
  'Maculopathy',
  'Allergic Conjunctivitis',
  'Posterior Vitreous Detachment (PVD)',
  'Blepharitis / MGD',
  'Keratoconus',
  'Others',
];

export const MANAGEMENT_OPTIONS = [
  'Prescription',
  'Update prescription',
  'Artificial tears',
  'NPAT (Non-Preserved Artificial Tears)',
  'Warm compress',
  'Cold compress',
  'Lid hygiene',
  'UV protection',
  'Cataract education',
  'Patient education',
  'Refer ophthalmologist',
  'Refer physician',
  'OCT',
  'Fundus photo',
  'Amsler',
  'HVF',
  'Follow-up',
];

export const ANTERIOR_SEGMENT_ITEMS = [
  { id: 'lidsLashes', label: 'Lids / Lashes' },
  { id: 'conjunctiva', label: 'Conjunctiva' },
  { id: 'cornea', label: 'Cornea' },
  { id: 'anteriorChamber', label: 'Anterior Chamber' },
  { id: 'iris', label: 'Iris' },
  { id: 'lens', label: 'Lens' },
  { id: 'tbut', label: 'TBUT' },
  { id: 'tearMeniscus', label: 'Tear Meniscus' },
  { id: 'staining', label: 'Staining' },
  { id: 'otherAnterior', label: 'Other Anterior Findings' },
];

export const POSTERIOR_SEGMENT_ITEMS = [
  { id: 'opticDisc', label: 'Optic Disc' },
  { id: 'cupDiscRatio', label: 'Cup Disc Ratio (CDR)' },
  { id: 'isntRule', label: 'ISNT Rule' },
  { id: 'macula', label: 'Macula' },
  { id: 'retina', label: 'Retina' },
  { id: 'bloodVessel', label: 'Blood Vessels' },
  { id: 'peripheralRetina', label: 'Peripheral Retina' },
  { id: 'otherPosterior', label: 'Other Posterior Findings' },
];

export const SPECIAL_TEST_ITEMS = [
  { id: 'amsler', label: 'Amsler Test' },
];
