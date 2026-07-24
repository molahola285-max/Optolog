export type EyeAffected = 'OD' | 'OS' | 'BE';

export type CardStatus = 'grey' | 'green' | 'red';

export interface FindingDetail {
  id: string;
  label: string;
  status: CardStatus;
  notesOD: string;
  notesOS: string;
}

export interface PatientDetails {
  id: string;
  patientNumber: string;
  age: string;
  gender: 'Male' | 'Female' | 'Other' | '';
  race: string;
  occupation: string;
  date: string;
  studentName: string;
  supervisor: string;
}

export interface ChiefComplaint {
  mainComplaint: string;
  eyeAffected: EyeAffected;
  durationValue: string;
  durationUnit: 'days' | 'weeks' | 'months' | 'years';
  severityScore: number; // 0 - 10
  triggers: string[];
  customTrigger: string;
  relievingFactors: string[];
  customRelieving: string;
  associatedSymptoms: string[];
  patientConcern: string;
}

export interface PreviousEyeExam {
  lastExamDate: string;
  previousDiagnoses: string[];
  customDiagnosis: string;
}

export interface SpectacleHistory {
  wearerType: 'Full-time wearer' | 'Part-time wearer' | 'Non spectacle wearer' | '';
  notes: string;
}

export interface ContactLensHistory {
  isUser: 'Yes' | 'No' | '';
  lensType: string;
  wearingSchedule: string;
  purpose: string;
}

export interface PreviousOcularConditions {
  trauma: boolean;
  traumaNotes: string;
  surgery: boolean;
  surgeryNotes: string;
  infection: boolean;
  infectionNotes: string;
  eyeMedication: boolean;
  medicationNotes: string;
}

export interface OcularHistory {
  previousExam: PreviousEyeExam;
  spectacles: SpectacleHistory;
  contactLens: ContactLensHistory;
  ocularConditions: PreviousOcularConditions;
  familyHistory: string;
}

export interface MedicalHistory {
  conditions: string[];
  customCondition: string;
  allergies: string[];
  customAllergy: string;
  systemicMedications: string;
}

export type VADropdownValue =
  | '6/4'
  | '6/5'
  | '6/6'
  | '6/7.5'
  | '6/9'
  | '6/12'
  | '6/15'
  | '6/18'
  | '6/24'
  | '6/36'
  | '6/60'
  | 'CF'
  | 'HM'
  | 'PL'
  | 'NPL'
  | '';

export type NearVADropdownValue =
  | 'N4'
  | 'N5'
  | 'N6'
  | 'N8'
  | 'N10'
  | 'N12'
  | 'N18'
  | 'N24'
  | '';

export interface VisualAcuityEye {
  unaidedVA: VADropdownValue;
  pinholeVA: VADropdownValue;
  aidedVA: VADropdownValue;
  bcva: VADropdownValue;
  nearVA: NearVADropdownValue;
  workingDistance: string; // e.g., "40 cm"
}

export interface VisualAcuityData {
  pinholeTestType?: 'Pinhole (PH)' | '+1.00 DS Test' | string;
  OD: VisualAcuityEye;
  OS: VisualAcuityEye;
}

export interface RefractionValues {
  sphere: number; // e.g. +1.25
  cylinder: number; // e.g. -0.50
  axis: number; // 0 to 180
  add?: number; // +0.75 to +4.00
  va: VADropdownValue;
}

export interface RefractionData {
  retinoscopy: {
    OD: RefractionValues;
    OS: RefractionValues;
  };
  subjective: {
    OD: RefractionValues;
    OS: RefractionValues;
  };
}

export interface BinocularVisionData {
  npc: string; // e.g. "6 cm / 8 cm"
  npa: string; // e.g. "10 cm"
  aa: string; // e.g. "10 D"
  phoriaDistance: string; // e.g. "Orthophoria" or "2 XP"
  phoriaNear: string; // e.g. "4 XP"
  pctDistance: string; // e.g. "Ortho"
  pctNear: string; // e.g. "6 XP"
  hirschberg: string; // e.g. "Centered OU"
  stereoacuity: string; // e.g. "40 sec arc"
  worth4DotDistance: string; // e.g. "4 dots"
  worth4DotNear: string; // e.g. "4 dots"
  acARatio: string; // e.g. "4:1"
}

export interface DiagnosisEntry {
  OD: string[];
  OS: string[];
  customOD: string;
  customOS: string;
  notes: string;
}

export interface DDxSuggestion {
  id: string;
  condition: string;
  reasoning: string;
  eye: 'OD' | 'OS' | 'BE';
  confirmed: boolean;
}

export interface ManagementData {
  options: string[];
  customManagement: string;
  patientEducationNotes: string;
}

export interface FollowUpData {
  tcaDate: string; // e.g. "2 weeks", "1 month", "2026-08-15"
  furtherInvestigations: string[];
  customInvestigation: string;
}

export interface OptometryCase {
  id: string;
  createdAt: string;
  updatedAt: string;
  patient: PatientDetails;
  chiefComplaint: ChiefComplaint;
  ocularHistory: OcularHistory;
  medicalHistory: MedicalHistory;
  visualAcuity: VisualAcuityData;
  refraction: RefractionData;
  binocularVision: BinocularVisionData;
  anteriorSegment: Record<string, FindingDetail>;
  posteriorSegment: Record<string, FindingDetail>;
  specialTests: Record<string, FindingDetail>;
  assessment: DiagnosisEntry;
  ddxSuggestions: DDxSuggestion[];
  management: ManagementData;
  followUp: FollowUpData;
  generatedReport?: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  passcodeUsed: string;
  createdAt: string;
  isApproved: boolean;
  deviceId: string;
}

export interface AdminConfig {
  passcode: string; // Registration passcode given by admin
  adminPassword: string; // Admin login password
  isWebsiteClosed: boolean; // Temporary close website status
  maintenanceMessage: string;
  allowedDevices: string[];
}

export interface AuthSessionState {
  currentUser: UserAccount | null;
  isAdminLoggedIn: boolean;
}

export interface UserSettings {
  studentName: string;
  supervisor: string;
  darkMode: boolean;
  universityStyle: 'Standard UK/US' | 'Abridged Logbook' | 'Detailed Academic';
  autoExpandOnDiagnosis: boolean;
  autoSave: boolean;
}

export const DEFAULT_USER_SETTINGS: UserSettings = {
  studentName: '',
  supervisor: '',
  darkMode: false,
  universityStyle: 'Standard UK/US',
  autoExpandOnDiagnosis: true,
  autoSave: true,
};

export function createDefaultCase(): OptometryCase {
  const today = new Date().toISOString().split('T')[0];
  return {
    id: 'case_' + Date.now(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    patient: {
      id: 'pt_' + Date.now(),
      patientNumber: '',
      age: '',
      gender: '',
      race: '',
      occupation: '',
      date: today,
      studentName: '',
      supervisor: '',
    },
    chiefComplaint: {
      mainComplaint: '',
      eyeAffected: 'BE',
      durationValue: '',
      durationUnit: 'days',
      severityScore: 3,
      triggers: [],
      customTrigger: '',
      relievingFactors: [],
      customRelieving: '',
      associatedSymptoms: [],
      patientConcern: '',
    },
    ocularHistory: {
      previousExam: {
        lastExamDate: '',
        previousDiagnoses: [],
        customDiagnosis: '',
      },
      spectacles: {
        wearerType: '',
        notes: '',
      },
      contactLens: {
        isUser: 'No',
        lensType: '',
        wearingSchedule: '',
        purpose: '',
      },
      ocularConditions: {
        trauma: false,
        traumaNotes: '',
        surgery: false,
        surgeryNotes: '',
        infection: false,
        infectionNotes: '',
        eyeMedication: false,
        medicationNotes: '',
      },
      familyHistory: '',
    },
    medicalHistory: {
      conditions: [],
      customCondition: '',
      allergies: [],
      customAllergy: '',
      systemicMedications: '',
    },
    visualAcuity: {
      pinholeTestType: 'Pinhole (PH)',
      OD: {
        unaidedVA: '',
        pinholeVA: '',
        aidedVA: '',
        bcva: '',
        nearVA: '',
        workingDistance: '40 cm',
      },
      OS: {
        unaidedVA: '',
        pinholeVA: '',
        aidedVA: '',
        bcva: '',
        nearVA: '',
        workingDistance: '40 cm',
      },
    },
    refraction: {
      retinoscopy: {
        OD: { sphere: 0, cylinder: 0, axis: 180, va: '6/6' },
        OS: { sphere: 0, cylinder: 0, axis: 180, va: '6/6' },
      },
      subjective: {
        OD: { sphere: 0, cylinder: 0, axis: 180, add: 0, va: '6/6' },
        OS: { sphere: 0, cylinder: 0, axis: 180, add: 0, va: '6/6' },
      },
    },
    binocularVision: {
      npc: '',
      npa: '',
      aa: '',
      phoriaDistance: '',
      phoriaNear: '',
      pctDistance: '',
      pctNear: '',
      hirschberg: '',
      stereoacuity: '',
      worth4DotDistance: '',
      worth4DotNear: '',
      acARatio: '',
    },
    anteriorSegment: {},
    posteriorSegment: {},
    specialTests: {},
    assessment: {
      OD: [],
      OS: [],
      customOD: '',
      customOS: '',
      notes: '',
    },
    ddxSuggestions: [],
    management: {
      options: [],
      customManagement: '',
      patientEducationNotes: '',
    },
    followUp: {
      tcaDate: '',
      furtherInvestigations: [],
      customInvestigation: '',
    },
  };
}

