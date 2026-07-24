import React, { useState, useEffect } from 'react';
import {
  Shield,
  X,
  KeyRound,
  Lock,
  Power,
  Users,
  Smartphone,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Save,
  Trash2,
  Sparkles,
  RefreshCw,
  Search,
  Check,
} from 'lucide-react';
import { UserAccount, AdminConfig } from '../../types';
import {
  getAdminConfig,
  saveAdminConfig,
  getUsers,
  saveUsers,
  getDeviceId,
} from '../../utils/authStorage';
import { subscribeToUsers, saveUserToCloud } from '../../lib/firebase';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfigChange: (newConfig: AdminConfig) => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  onConfigChange,
}) => {
  const [config, setConfig] = useState<AdminConfig>(getAdminConfig());
  const [users, setUsersList] = useState<UserAccount[]>(getUsers());
  
  // Security verification unlock state
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [inputPassword, setInputPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  // Tab within Admin Panel
  const [adminTab, setAdminTab] = useState<'access' | 'users' | 'security'>('access');

  // Input states
  const [passcode, setPasscode] = useState(config.passcode);
  const [adminPassword, setAdminPassword] = useState(config.adminPassword);
  const [isWebsiteClosed, setIsWebsiteClosed] = useState(config.isWebsiteClosed);
  const [maintenanceMessage, setMaintenanceMessage] = useState(config.maintenanceMessage);
  
  // Feedback
  const [statusMessage, setStatusMessage] = useState('');
  const [userSearchQuery, setUserSearchQuery] = useState('');

  const currentDeviceId = getDeviceId();

  useEffect(() => {
    if (isOpen) {
      const currentConf = getAdminConfig();
      setConfig(currentConf);
      setPasscode(currentConf.passcode);
      setAdminPassword(currentConf.adminPassword);
      setIsWebsiteClosed(currentConf.isWebsiteClosed);
      setMaintenanceMessage(currentConf.maintenanceMessage);
      setUsersList(getUsers());
      setStatusMessage('');
      setIsUnlocked(false);
      setInputPassword('');
      setAuthError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (inputPassword === config.adminPassword) {
      setIsUnlocked(true);
    } else {
      setAuthError('Incorrect Admin Password! Please try again.');
    }
  };

  const handleSaveAccessAndPasscode = () => {
    if (!passcode.trim()) {
      setStatusMessage('Error: Registration Passcode cannot be blank.');
      return;
    }
    if (!adminPassword.trim()) {
      setStatusMessage('Error: Admin Password cannot be blank.');
      return;
    }

    const updatedConfig: AdminConfig = {
      ...config,
      passcode: passcode.trim(),
      adminPassword: adminPassword.trim(),
      isWebsiteClosed,
      maintenanceMessage: maintenanceMessage.trim(),
    };

    saveAdminConfig(updatedConfig);
    setConfig(updatedConfig);
    onConfigChange(updatedConfig);
    setStatusMessage('Admin settings updated successfully!');
    setTimeout(() => setStatusMessage(''), 3000);
  };

  const handleToggleUserApproval = (userId: string) => {
    let targetUser: UserAccount | undefined;
    const updated = users.map((u) => {
      if (u.id === userId) {
        targetUser = { ...u, isApproved: !u.isApproved };
        return targetUser;
      }
      return u;
    });
    setUsersList(updated);
    saveUsers(updated);
    if (targetUser) {
      saveUserToCloud(targetUser).catch((err) => console.error('Cloud user sync error:', err));
    }
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('Are you sure you want to delete this user account?')) {
      const updated = users.filter((u) => u.id !== userId);
      setUsersList(updated);
      saveUsers(updated);
    }
  };

  const handleToggleDeviceAllow = (deviceId: string) => {
    if (!deviceId) return;
    let allowed = [...(config.allowedDevices || [])];
    if (allowed.includes(deviceId)) {
      allowed = allowed.filter((d) => d !== deviceId);
    } else {
      allowed.push(deviceId);
    }

    const updatedConfig = { ...config, allowedDevices: allowed };
    saveAdminConfig(updatedConfig);
    setConfig(updatedConfig);
    onConfigChange(updatedConfig);
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.deviceId?.toLowerCase().includes(userSearchQuery.toLowerCase())
  );

  if (!isUnlocked) {
    return (
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-4 text-slate-100">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold border border-sky-500/30">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Admin Access Verification</h3>
                <p className="text-xs text-slate-400">Password required to enter control center</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {authError && (
            <div className="p-2.5 rounded-xl bg-rose-950 border border-rose-800 text-rose-300 text-xs flex items-center gap-2 font-medium">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleVerifyPassword} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoFocus
                  required
                  value={inputPassword}
                  onChange={(e) => setInputPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                >
                  <KeyRound className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-lg shadow-sky-600/30 flex items-center gap-1.5 transition-all"
              >
                <Shield className="w-4 h-4" /> Unlock Admin Panel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl flex flex-col max-h-[90vh] text-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold border border-sky-500/30">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                Admin Control Center
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-950 text-sky-300 border border-sky-800">
                  SYSTEM ADMIN
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Manage user accounts, passcodes, device authorization, and portal availability
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-slate-950/60 border-b border-slate-800 px-4 sm:px-6 pt-2 gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAdminTab('access')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-t border-x ${
              adminTab === 'access'
                ? 'bg-slate-900 border-slate-700 text-sky-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Power className="w-3.5 h-3.5" /> Portal Status & Passcodes
            </span>
          </button>

          <button
            type="button"
            onClick={() => setAdminTab('users')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all border-t border-x ${
              adminTab === 'users'
                ? 'bg-slate-900 border-slate-700 text-sky-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" /> User Accounts & Devices ({users.length})
            </span>
          </button>
        </div>

        {/* Feedback message banner */}
        {statusMessage && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-emerald-950 border border-emerald-700 text-emerald-200 text-xs font-bold flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {statusMessage}
            </span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* TAB 1: PORTAL STATUS & PASSCODES */}
          {adminTab === 'access' && (
            <div className="space-y-6">
              {/* Temporary Close Website Switch */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Power className={`w-4 h-4 ${isWebsiteClosed ? 'text-amber-400' : 'text-emerald-400'}`} />
                      Temporary Close Website (Maintenance Mode)
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      When turned ON, non-admin users will be blocked from accessing forms and see a maintenance notice.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsWebsiteClosed(!isWebsiteClosed)}
                    className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                      isWebsiteClosed
                        ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-lg shadow-amber-900/40'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/40'
                    }`}
                  >
                    <Power className="w-4 h-4" />
                    {isWebsiteClosed ? 'Status: WEBSITE CLOSED' : 'Status: WEBSITE OPEN'}
                  </button>
                </div>

                {isWebsiteClosed && (
                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <label className="block text-xs font-bold text-amber-300">
                      Maintenance Notice displayed to Users:
                    </label>
                    <textarea
                      rows={2}
                      value={maintenanceMessage}
                      onChange={(e) => setMaintenanceMessage(e.target.value)}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-amber-700/60 text-amber-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                )}
              </div>

              {/* Passcode & Credentials Management */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Registration Passcode */}
                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-indigo-950 text-indigo-400 border border-indigo-800 flex items-center justify-center font-bold">
                      <KeyRound className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Registration Passcode</h4>
                      <p className="text-[11px] text-slate-400">Passcode students must enter to sign up</p>
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="e.g. OPTO2026"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-indigo-700/60 text-indigo-200 font-mono text-sm font-bold focus:outline-none focus:border-indigo-400 uppercase tracking-widest"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500">
                    Share this passcode with authorized students or staff to allow them to create an account.
                  </p>
                </div>

                {/* Admin Password */}
                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-sky-950 text-sky-400 border border-sky-800 flex items-center justify-center font-bold">
                      <Lock className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Admin Portal Password</h4>
                      <p className="text-[11px] text-slate-400">Password required to open this Admin Panel</p>
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Enter admin password"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-sky-700/60 text-sky-200 font-mono text-sm font-bold focus:outline-none focus:border-sky-400"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500">
                    Use this password when logging into the Admin Portal button.
                  </p>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleSaveAccessAndPasscode}
                  className="px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-lg shadow-sky-600/30 flex items-center gap-2 transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Access & Passcode Settings</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: USER ACCOUNTS & DEVICES */}
          {adminTab === 'users' && (
            <div className="space-y-4">
              {/* Search & Overview bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={userSearchQuery}
                    onChange={(e) => setUserSearchQuery(e.target.value)}
                    placeholder="Search users or device IDs..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="text-xs text-slate-400">
                  Total Users: <strong className="text-white">{users.length}</strong> | Allowed Devices: <strong className="text-sky-400">{(config.allowedDevices || []).length}</strong>
                </div>
              </div>

              {/* Users Table */}
              <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800 font-bold">
                      <tr>
                        <th className="p-3">User</th>
                        <th className="p-3">Passcode Used</th>
                        <th className="p-3">Device ID</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {filteredUsers.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-6 text-center text-slate-500">
                            No user accounts found.
                          </td>
                        </tr>
                      ) : (
                        filteredUsers.map((u) => {
                          const isDeviceWhitelisted = (config.allowedDevices || []).includes(u.deviceId);
                          return (
                            <tr key={u.id} className="hover:bg-slate-900/50 transition-colors">
                              <td className="p-3">
                                <div className="font-bold text-white">{u.name}</div>
                                <div className="text-[11px] text-slate-400">{u.email}</div>
                              </td>
                              <td className="p-3 font-mono text-indigo-300 font-semibold">
                                {u.passcodeUsed || '-'}
                              </td>
                              <td className="p-3">
                                <div className="font-mono text-[11px] text-slate-300 flex items-center gap-1">
                                  <Smartphone className="w-3.5 h-3.5 text-slate-500" />
                                  {u.deviceId || 'Unknown'}
                                </div>
                              </td>
                              <td className="p-3">
                                {u.isApproved ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold">
                                    <CheckCircle2 className="w-3 h-3" /> Approved
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-950 text-rose-400 border border-rose-800 text-[10px] font-bold">
                                    <XCircle className="w-3 h-3" /> Blocked
                                  </span>
                                )}
                              </td>
                              <td className="p-3 text-right space-x-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleToggleUserApproval(u.id)}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border ${
                                    u.isApproved
                                      ? 'bg-slate-800 hover:bg-slate-700 text-rose-300 border-slate-700'
                                      : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500'
                                  }`}
                                >
                                  {u.isApproved ? 'Block User' : 'Approve User'}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleToggleDeviceAllow(u.deviceId)}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border ${
                                    isDeviceWhitelisted
                                      ? 'bg-sky-950 text-sky-300 border-sky-800'
                                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border-slate-700'
                                  }`}
                                  title="Whitelist Device ID"
                                >
                                  {isDeviceWhitelisted ? 'Device Allowed ✓' : '+ Allow Device'}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleDeleteUser(u.id)}
                                  className="p-1 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                                  title="Delete User"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Current Device Admin Notice */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                <span>Your Current Device ID: <code className="font-mono text-sky-400">{currentDeviceId}</code></span>
                <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Authorized Admin Session
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <span>OptoLog Admin Management Module</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-colors"
          >
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
};
