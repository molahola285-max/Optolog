export type LibraryCategory =
  | 'triggers'
  | 'relieving'
  | 'associatedSymptoms'
  | 'symptoms'
  | 'conditions'
  | 'allergies'
  | 'diagnoses'
  | 'management'
  | 'investigations'
  | 'ethnicities';

const STORAGE_KEY = 'optometry_custom_library_v2';

export interface CustomLibraryState {
  triggers: string[];
  relieving: string[];
  associatedSymptoms: string[];
  symptoms: string[];
  conditions: string[];
  allergies: string[];
  diagnoses: string[];
  management: string[];
  investigations: string[];
  ethnicities: string[];
}

const DEFAULT_LIBRARY: CustomLibraryState = {
  triggers: [],
  relieving: [],
  associatedSymptoms: [],
  symptoms: [],
  conditions: [],
  allergies: [],
  diagnoses: [],
  management: [],
  investigations: [],
  ethnicities: [],
};

export function getCustomLibrary(): CustomLibraryState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          ...DEFAULT_LIBRARY,
          ...parsed,
        };
      }
    }
  } catch (e) {
    console.error('Failed to read custom library:', e);
  }
  return DEFAULT_LIBRARY;
}

export function saveCustomOption(category: LibraryCategory, option: string): string[] {
  const trimmed = option.trim();
  if (!trimmed) return getCustomLibrary()[category] || [];
  const lib = getCustomLibrary();
  const currentItems = lib[category] || [];
  if (!currentItems.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
    const updated = [...currentItems, trimmed];
    lib[category] = updated;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lib));
    } catch (e) {
      console.error('Failed to save option:', e);
    }
    return updated;
  }
  return currentItems;
}

export function removeCustomOption(category: LibraryCategory, option: string): string[] {
  const lib = getCustomLibrary();
  const currentItems = lib[category] || [];
  const updated = currentItems.filter((i) => i.toLowerCase() !== option.toLowerCase());
  lib[category] = updated;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lib));
  } catch (e) {
    console.error('Failed to remove option:', e);
  }
  return updated;
}
