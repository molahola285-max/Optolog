import { UserAccount, AdminConfig, AuthSessionState } from '../types';

const ADMIN_CONFIG_KEY = 'optolog_admin_config_v1';
const USERS_KEY = 'optolog_users_v1';
const SESSION_KEY = 'optolog_auth_session_v1';
const DEVICE_ID_KEY = 'optolog_device_id_v1';

export const DEFAULT_ADMIN_CONFIG: AdminConfig = {
  passcode: 'OPTO2026',
  adminPassword: 'admin321',
  isWebsiteClosed: false,
  maintenanceMessage: 'The OptoLog platform is temporarily closed by the administrator for scheduled maintenance.',
  allowedDevices: [],
};

// Device ID management
export function getDeviceId(): string {
  try {
    let devId = localStorage.getItem(DEVICE_ID_KEY);
    if (!devId) {
      devId = 'DEV-' + Math.random().toString(36).substring(2, 9).toUpperCase() + '-' + Date.now().toString(36).toUpperCase();
      localStorage.setItem(DEVICE_ID_KEY, devId);
    }
    return devId;
  } catch {
    return 'DEV-UNKNOWN';
  }
}

// Admin Config management
export function getAdminConfig(): AdminConfig {
  try {
    const raw = localStorage.getItem(ADMIN_CONFIG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.adminPassword === 'admin123') {
        parsed.adminPassword = 'admin321';
        saveAdminConfig({ ...DEFAULT_ADMIN_CONFIG, ...parsed });
      }
      return { ...DEFAULT_ADMIN_CONFIG, ...parsed };
    }
  } catch {
    // fallback
  }
  saveAdminConfig(DEFAULT_ADMIN_CONFIG);
  return DEFAULT_ADMIN_CONFIG;
}

export function saveAdminConfig(config: AdminConfig): void {
  try {
    localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(config));
  } catch (err) {
    console.error('Failed to save admin config:', err);
  }
}

// Users management
export function getUsers(): UserAccount[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // fallback
  }
  return [];
}

export function saveUsers(users: UserAccount[]): void {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (err) {
    console.error('Failed to save users:', err);
  }
}

// Session management
export function getCurrentSession(): AuthSessionState {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // fallback
  }
  return { currentUser: null, isAdminLoggedIn: false };
}

export function saveCurrentSession(session: AuthSessionState): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (err) {
    console.error('Failed to save session:', err);
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // fallback
  }
}
