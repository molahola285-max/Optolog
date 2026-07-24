import React, { useState, useEffect } from 'react';
import { Shield, KeyRound, Lock, User, Mail, ArrowRight, CheckCircle2, AlertCircle, Eye, EyeOff, Sparkles, Building2 } from 'lucide-react';
import { UserAccount, AdminConfig } from '../../types';
import { getAdminConfig, getUsers, saveUsers, saveCurrentSession, getDeviceId } from '../../utils/authStorage';
import { subscribeToUsers, saveUserToCloud } from '../../lib/firebase';

interface AuthScreenProps {
  onLoginSuccess: (user: UserAccount) => void;
  onAdminLoginSuccess: () => void;
  adminConfig: AdminConfig;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onLoginSuccess,
  onAdminLoginSuccess,
  adminConfig,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  
  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [signupPasscode, setSignupPasscode] = useState('');
  
  // Admin Login modal state
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminInputPassword, setAdminInputPassword] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  
  // Error & Info feedback
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [adminErrorMsg, setAdminErrorMsg] = useState('');

  const currentDeviceId = getDeviceId();

  useEffect(() => {
    const unsub = subscribeToUsers((cloudUsers) => {
      if (cloudUsers.length > 0) {
        saveUsers(cloudUsers);
      }
    });
    return () => unsub();
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    const users = getUsers();
    const foundUser = users.find(
      (u) => u.email.toLowerCase() === loginEmail.trim().toLowerCase()
    );

    if (!foundUser) {
      setErrorMsg('No account found with this email. Please sign up or check credentials.');
      return;
    }

    if (foundUser.password !== loginPassword) {
      setErrorMsg('Incorrect password. Please try again.');
      return;
    }

    if (!foundUser.isApproved) {
      setErrorMsg('Your account has been temporarily blocked or is pending approval by the administrator.');
      return;
    }

    // Check if website is temporarily closed by Admin
    if (adminConfig.isWebsiteClosed) {
      setErrorMsg('The website is currently closed for maintenance by the administrator. Please check back later or contact Admin.');
      return;
    }

    // Login successful
    saveCurrentSession({ currentUser: foundUser, isAdminLoggedIn: false });
    onLoginSuccess(foundUser);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!signupName.trim() || !signupEmail.trim() || !signupPassword.trim() || !signupPasscode.trim()) {
      setErrorMsg('All fields including the Admin Passcode are required.');
      return;
    }

    if (signupPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    // Validate Passcode
    if (signupPasscode.trim() !== adminConfig.passcode) {
      setErrorMsg('Invalid Passcode! Please request the valid registration passcode from your Administrator.');
      return;
    }

    const users = getUsers();
    const existing = users.find((u) => u.email.toLowerCase() === signupEmail.trim().toLowerCase());
    if (existing) {
      setErrorMsg('An account with this email already exists. Please log in.');
      return;
    }

    const newUser: UserAccount = {
      id: 'usr_' + Date.now().toString(36),
      name: signupName.trim(),
      email: signupEmail.trim(),
      password: signupPassword,
      passcodeUsed: signupPasscode.trim(),
      createdAt: new Date().toISOString().split('T')[0],
      isApproved: true, // Approved upon passing admin passcode
      deviceId: currentDeviceId,
    };

    saveUsers([...users, newUser]);
    saveUserToCloud(newUser).catch((err) => console.error('Cloud user save error:', err));

    // Check if website is closed
    if (adminConfig.isWebsiteClosed) {
      setSuccessMsg('Account created successfully! However, the website is currently in maintenance mode by Admin.');
      setActiveTab('login');
      return;
    }

    saveCurrentSession({ currentUser: newUser, isAdminLoggedIn: false });
    onLoginSuccess(newUser);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminErrorMsg('');

    if (adminInputPassword !== adminConfig.adminPassword) {
      setAdminErrorMsg('Incorrect Admin Password. Access denied.');
      return;
    }

    saveCurrentSession({ currentUser: null, isAdminLoggedIn: true });
    setIsAdminModalOpen(false);
    onAdminLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-center items-center p-4 sm:p-6 relative overflow-hidden select-none">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header Controls (Admin Portal Button) */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <button
          type="button"
          onClick={() => setIsAdminModalOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all shadow-md hover:border-sky-500/50"
        >
          <Shield className="w-4 h-4 text-sky-400" />
          <span>Admin Portal</span>
        </button>
      </div>

      {/* Website Closed Notice Banner if Active */}
      {adminConfig.isWebsiteClosed && (
        <div className="w-full max-w-md mb-6 p-4 rounded-2xl bg-amber-950/80 border border-amber-600/60 text-amber-200 text-xs text-center shadow-lg space-y-2 backdrop-blur-md">
          <div className="inline-flex items-center gap-1.5 font-bold text-amber-400 text-sm">
            <Lock className="w-4 h-4" /> Website Temporarily Closed
          </div>
          <p>{adminConfig.maintenanceMessage}</p>
          <p className="text-[11px] text-amber-300/80">
            Admins can log in using the <strong>Admin Portal</strong> button at top right to reopen access.
          </p>
        </div>
      )}

      {/* Main Auth Card */}
      <div className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 backdrop-blur-xl">
        {/* Brand Title */}
        <div className="text-center mb-6 space-y-2">
          <div className="w-12 h-12 bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-2xl mx-auto flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-sky-500/20">
            OL
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            OptoLog Clinical Portal
          </h2>
          <p className="text-xs text-slate-400 font-medium">
            Primary Eye Care & Optometry Case Logbook
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 mb-6">
          <button
            type="button"
            onClick={() => {
              setActiveTab('login');
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'login'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('signup');
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'signup'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Feedback Alert Messages */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-950/80 border border-rose-700/60 text-rose-200 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>{errorMsg}</div>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-700/60 text-emerald-200 text-xs flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>{successMsg}</div>
          </div>
        )}

        {/* Login Form */}
        {activeTab === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showLoginPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                >
                  {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2 transition-all"
            >
              <span>Log In to Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Sign Up Form */}
        {activeTab === 'signup' && (
          <form onSubmit={handleSignUp} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Full Name / Student Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="e.g. Jane Doe"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Account Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showSignupPassword ? 'text' : 'password'}
                  required
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowSignupPassword(!showSignupPassword)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                >
                  {showSignupPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Admin Passcode Requirement */}
            <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-700/50 space-y-1.5">
              <label className="block text-xs font-bold text-indigo-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-indigo-400" /> Admin Access Passcode
                </span>
                <span className="text-[10px] text-indigo-400 font-normal">Required</span>
              </label>
              <p className="text-[11px] text-slate-400">
                Enter the passcode provided by your administrator or supervisor to sign up.
              </p>
              <input
                type="text"
                required
                value={signupPasscode}
                onChange={(e) => setSignupPasscode(e.target.value)}
                placeholder="Enter passcode from admin"
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-indigo-600/60 text-indigo-200 font-mono text-xs focus:outline-none focus:border-indigo-400 uppercase tracking-widest"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2 transition-all mt-2"
            >
              <span>Create Account & Log In</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="mt-6 text-center border-t border-slate-800/80 pt-4 text-[11px] text-slate-500">
          Device Registration ID: <code className="font-mono text-slate-400">{currentDeviceId}</code>
        </div>
      </div>

      {/* Admin Login Modal */}
      {isAdminModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Admin Portal Login</h3>
                <p className="text-xs text-slate-400">Enter Admin Password to manage system</p>
              </div>
            </div>

            {adminErrorMsg && (
              <div className="p-2.5 rounded-lg bg-rose-950 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{adminErrorMsg}</span>
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Admin Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type={showAdminPassword ? 'text' : 'password'}
                    autoFocus
                    required
                    value={adminInputPassword}
                    onChange={(e) => setAdminInputPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPassword(!showAdminPassword)}
                    className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                  >
                    {showAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsAdminModalOpen(false);
                    setAdminErrorMsg('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md transition-colors flex items-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5" /> Log In as Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
