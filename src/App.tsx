import { useState, useEffect } from 'react';
import {
  OptometryCase,
  UserSettings,
  UserAccount,
  AdminConfig,
  AuthSessionState,
  createDefaultCase,
  DEFAULT_USER_SETTINGS,
} from './types';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { PatientDetailsSection } from './components/form/PatientDetailsSection';
import { ChiefComplaintSection } from './components/form/ChiefComplaintSection';
import { OcularHistorySection } from './components/form/OcularHistorySection';
import { MedicalHistorySection } from './components/form/MedicalHistorySection';
import { VisualAcuitySection } from './components/form/VisualAcuitySection';
import { RefractionSection } from './components/form/RefractionSection';
import { BinocularVisionSection } from './components/form/BinocularVisionSection';
import { AnteriorSegmentSection } from './components/form/AnteriorSegmentSection';
import { PosteriorSegmentSection } from './components/form/PosteriorSegmentSection';
import { SpecialTestsSection } from './components/form/SpecialTestsSection';
import { AssessmentSection } from './components/form/AssessmentSection';
import { ManagementSection } from './components/form/ManagementSection';
import { FollowUpSection } from './components/form/FollowUpSection';
import { ReportViewerModal } from './components/ReportViewerModal';
import { SettingsModal } from './components/SettingsModal';
import { PreviousCases } from './components/PreviousCases';
import { ContactLensModule } from './components/ContactLensModule';
import { FilledCaseSummaryNoteList } from './components/common/FilledCaseSummaryNoteList';
import { AuthScreen } from './components/auth/AuthScreen';
import { AdminPanelModal } from './components/admin/AdminPanelModal';
import {
  getAdminConfig,
  getCurrentSession,
  saveCurrentSession,
  clearSession,
} from './utils/authStorage';
import { generateClinicalLogbookMarkdown as generateUniversityLogbookText } from './utils/historyGenerator';
import { DIAGNOSIS_SMART_EXPANSIONS } from './data/clinicalRules';
import {
  User,
  MessageSquare,
  Eye,
  Activity,
  Maximize2,
  Glasses,
  Compass,
  Layers,
  CircleDot,
  CheckCircle,
  Stethoscope,
  Briefcase,
  Calendar,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Save,
  Check,
  Home,
  Shield,
  Lock,
  Power,
} from 'lucide-react';

type TabView = 'dashboard' | 'form' | 'contactLens' | 'cases' | 'settings';

export function App() {
  const [adminConfig, setAdminConfig] = useState<AdminConfig>(() => getAdminConfig());
  const [session, setSession] = useState<AuthSessionState>(() => getCurrentSession());
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  const [activeTab, setActiveTab] = useState<TabView>('dashboard');
  const [activeSectionIndex, setActiveSectionIndex] = useState<number>(0);
  const [caseData, setCaseData] = useState<OptometryCase>(() => createDefaultCase());

  // Anti-Cloning & Security Event Protections
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      // Prevent right click context menu except inside editable inputs/textareas
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Block common source-inspection & save shortcuts: F12, Ctrl+U, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+S
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.key === 'u') ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j')) ||
        (e.ctrlKey && (e.key === 's' || e.key === 'S'))
      ) {
        // Allow ctrl+s in editable inputs if needed, otherwise block
        const target = e.target as HTMLElement;
        if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
          e.preventDefault();
        }
      }
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const [settings, setSettings] = useState<UserSettings>(() => {
    const stored = localStorage.getItem('optometry_user_settings');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          return { ...DEFAULT_USER_SETTINGS, ...parsed };
        }
      } catch {
        return DEFAULT_USER_SETTINGS;
      }
    }
    return DEFAULT_USER_SETTINGS;
  });

  const [savedCases, setSavedCases] = useState<OptometryCase[]>(() => {
    const stored = localStorage.getItem('optometry_saved_cases');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [showReportModal, setShowReportModal] = useState(false);
  const [reportMarkdown, setReportMarkdown] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [draftSavedAlert, setDraftSavedAlert] = useState(false);

  const handleLogout = () => {
    clearSession();
    setSession({ currentUser: null, isAdminLoggedIn: false });
    setIsAdminPanelOpen(false);
  };

  // Apply dark mode class to html tag
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('optometry_user_settings', JSON.stringify(settings));
  }, [settings]);

  // Persist saved cases
  useEffect(() => {
    localStorage.setItem('optometry_saved_cases', JSON.stringify(savedCases));
  }, [savedCases]);

  // Auto-save working draft if enabled
  useEffect(() => {
    if (settings.autoSave) {
      localStorage.setItem('optometry_working_draft', JSON.stringify(caseData));
    }
  }, [caseData, settings.autoSave]);

  // Auth Guard: If not logged in as user or admin, show AuthScreen
  if (!session.currentUser && !session.isAdminLoggedIn) {
    return (
      <AuthScreen
        adminConfig={adminConfig}
        onLoginSuccess={(user) => {
          setSession({ currentUser: user, isAdminLoggedIn: false });
          if (user.name && !settings.studentName) {
            setSettings({ ...settings, studentName: user.name });
          }
        }}
        onAdminLoginSuccess={() => {
          setSession({ currentUser: null, isAdminLoggedIn: true });
          setIsAdminPanelOpen(true);
        }}
      />
    );
  }

  // Maintenance Mode Guard: If website closed and user is not admin
  if (adminConfig.isWebsiteClosed && !session.isAdminLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center space-y-6 select-none">
        <div className="w-16 h-16 rounded-3xl bg-amber-950 text-amber-400 border border-amber-700/60 flex items-center justify-center shadow-2xl">
          <Lock className="w-8 h-8" />
        </div>
        <div className="max-w-md space-y-3">
          <h2 className="text-2xl font-bold text-white tracking-tight">Portal Temporarily Closed</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-inner">
            {adminConfig.maintenanceMessage}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors"
          >
            Log Out / Switch Account
          </button>
          <button
            type="button"
            onClick={() => setIsAdminPanelOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-colors flex items-center gap-2 shadow-lg shadow-sky-600/30"
          >
            <Shield className="w-4 h-4" /> Admin Unlock
          </button>
        </div>

        {isAdminPanelOpen && (
          <AdminPanelModal
            isOpen={isAdminPanelOpen}
            onClose={() => setIsAdminPanelOpen(false)}
            onConfigChange={(newConf) => setAdminConfig(newConf)}
          />
        )}
      </div>
    );
  }

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleStartNewCase = () => {
    const newCase = createDefaultCase();
    newCase.patient.studentName = settings.studentName;
    newCase.patient.supervisor = settings.supervisor;
    setCaseData(newCase);
    setActiveSectionIndex(0);
    setActiveTab('form');
  };

  const handleSmartExpansion = (diagnosis: string) => {
    if (!settings?.autoExpandOnDiagnosis) return;
    const exp = DIAGNOSIS_SMART_EXPANSIONS[diagnosis];
    if (exp) {
      const items = [...(exp.anterior || []), ...(exp.posterior || []), ...(exp.special || [])];
      if (items.length > 0) {
        showToast(`⚡ Smart Expansion (${diagnosis}): Focus fields ${items.join(', ')}`);
      }
    }
  };

  const handleGenerateReport = async () => {
    setShowReportModal(true);
    setIsGeneratingAI(true);

    // Generate immediate structured university text
    const localText = generateUniversityLogbookText(caseData);
    setReportMarkdown(localText);

    try {
      // Send to server Gemini API
      const res = await fetch('/api/generate-logbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ caseData, settings }),
      });

      const data = await res.json();
      if (data.success && data.report) {
        setReportMarkdown(data.report);
      }
    } catch {
      // Fallback stays as localText
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleSaveWorkingCase = () => {
    const existingIndex = savedCases.findIndex((c) => c.id === caseData.id);
    let updatedList: OptometryCase[];
    if (existingIndex >= 0) {
      updatedList = [...savedCases];
      updatedList[existingIndex] = { ...caseData, updatedAt: new Date().toISOString() };
    } else {
      updatedList = [{ ...caseData, updatedAt: new Date().toISOString() }, ...savedCases];
    }
    setSavedCases(updatedList);
    setDraftSavedAlert(true);
    setTimeout(() => setDraftSavedAlert(false), 2000);
  };

  const handleDeleteCase = (id: string) => {
    setSavedCases((prev) => prev.filter((c) => c.id !== id));
    showToast('Patient record deleted');
  };

  const handleDeleteMultipleCases = (ids: string[]) => {
    setSavedCases((prev) => prev.filter((c) => !ids.includes(c.id)));
    showToast(`${ids.length} patient records deleted`);
  };

  const handleClearAllCases = () => {
    setSavedCases([]);
    showToast('All patient history deleted');
  };

  const handleDuplicateCase = (c: OptometryCase) => {
    const dup: OptometryCase = {
      ...JSON.parse(JSON.stringify(c)),
      id: 'case_' + Date.now(),
      createdAt: new Date().toISOString(),
      patient: {
        ...c.patient,
        patientNumber: (c.patient.patientNumber || 'Patient') + ' (Copy)',
        date: new Date().toISOString().split('T')[0],
      },
    };
    setCaseData(dup);
    setActiveTab('form');
    showToast('Duplicated case as new examination template');
  };

  // Form Section Accordion Items definition
  const sections = [
    {
      id: 'patient',
      title: 'Patient Details',
      subtitle: 'MRN, Age, Gender, Ethnicity, Student & Supervisor',
      icon: User,
      color: 'text-sky-600',
      component: (
        <PatientDetailsSection
          data={caseData.patient}
          onChange={(patient) => setCaseData({ ...caseData, patient })}
        />
      ),
    },
    {
      id: 'cc',
      title: 'Chief Complaint & History of Presenting Illness (HPI)',
      subtitle: 'Main complaint, onset, duration, severity, modifying factors',
      icon: MessageSquare,
      color: 'text-indigo-600',
      component: (
        <ChiefComplaintSection
          data={caseData.chiefComplaint}
          onChange={(chiefComplaint) => setCaseData({ ...caseData, chiefComplaint })}
        />
      ),
    },
    {
      id: 'ocularHistory',
      title: 'Ocular History',
      subtitle: 'Spectacles, contact lens, previous conditions, family history',
      icon: Eye,
      color: 'text-cyan-600',
      component: (
        <OcularHistorySection
          data={caseData.ocularHistory}
          onChange={(ocularHistory) => setCaseData({ ...caseData, ocularHistory })}
        />
      ),
    },
    {
      id: 'medicalHistory',
      title: 'Medical & Systemic History',
      subtitle: 'Diabetes, hypertension, allergies, systemic medications',
      icon: Activity,
      color: 'text-rose-600',
      component: (
        <MedicalHistorySection
          data={caseData.medicalHistory}
          onChange={(medicalHistory) => setCaseData({ ...caseData, medicalHistory })}
        />
      ),
    },
    {
      id: 'va',
      title: 'Visual Acuity Examination',
      subtitle: 'Unaided, pinhole (PH), aided VA, near VA (OD/OS)',
      icon: Maximize2,
      color: 'text-emerald-600',
      component: (
        <VisualAcuitySection
          data={caseData.visualAcuity}
          onChange={(visualAcuity) => setCaseData({ ...caseData, visualAcuity })}
        />
      ),
    },
    {
      id: 'refraction',
      title: 'Refraction (Objective & Subjective)',
      subtitle: 'Retinoscopy, subjective Rx, power increment controls',
      icon: Glasses,
      color: 'text-amber-600',
      component: (
        <RefractionSection
          data={caseData.refraction}
          onChange={(refraction) => setCaseData({ ...caseData, refraction })}
        />
      ),
    },
    {
      id: 'binocular',
      title: 'Binocular Vision & Ocular Motility',
      subtitle: 'NPC, NPA, AA, Phoria, PCT, Stereoacuity, Worth 4 Dot',
      icon: Compass,
      color: 'text-purple-600',
      component: (
        <BinocularVisionSection
          data={caseData.binocularVision}
          onChange={(binocularVision) => setCaseData({ ...caseData, binocularVision })}
        />
      ),
    },
    {
      id: 'anterior',
      title: 'Anterior Segment Slit Lamp Exam (OD / OS)',
      subtitle: 'Grey/Green/Red card system for Lids, Cornea, AC, Lens, TBUT',
      icon: Layers,
      color: 'text-blue-600',
      component: (
        <AnteriorSegmentSection
          data={caseData.anteriorSegment}
          onChange={(anteriorSegment) => setCaseData({ ...caseData, anteriorSegment })}
        />
      ),
    },
    {
      id: 'posterior',
      title: 'Posterior Segment & Fundus Exam (OD / OS)',
      subtitle: 'Grey/Green/Red cards for Optic Disc, CDR, Macula, Retina',
      icon: CircleDot,
      color: 'text-teal-600',
      component: (
        <PosteriorSegmentSection
          data={caseData.posteriorSegment}
          onChange={(posteriorSegment) => setCaseData({ ...caseData, posteriorSegment })}
        />
      ),
    },
    {
      id: 'special',
      title: 'Special Diagnostic Tests',
      subtitle: 'IOP tonometry, Amsler, Ishihara, Pupil/RAPD, OCT, HVF',
      icon: CheckCircle,
      color: 'text-fuchsia-600',
      component: (
        <SpecialTestsSection
          data={caseData.specialTests}
          onChange={(specialTests) => setCaseData({ ...caseData, specialTests })}
        />
      ),
    },
    {
      id: 'assessment',
      title: 'Assessment & Diagnosis (OD / OS)',
      subtitle: 'Smart diagnosis selection & Differential Diagnosis (DDX) Assistant',
      icon: Stethoscope,
      color: 'text-sky-600',
      component: (
        <AssessmentSection
          data={caseData.assessment}
          fullCase={caseData}
          onChange={(assessment) => setCaseData({ ...caseData, assessment })}
          onTriggerSmartExpansion={handleSmartExpansion}
        />
      ),
    },
    {
      id: 'management',
      title: 'Management & Plan',
      subtitle: 'Prescription, artificial tears, NPAT, referral, patient education',
      icon: Briefcase,
      color: 'text-emerald-600',
      component: (
        <ManagementSection
          data={caseData.management}
          onChange={(management) => setCaseData({ ...caseData, management })}
        />
      ),
    },
    {
      id: 'followUp',
      title: 'Follow-Up Schedule (TCA)',
      subtitle: 'To Come Again timeframe & required future investigations',
      icon: Calendar,
      color: 'text-orange-600',
      component: (
        <FollowUpSection
          data={caseData.followUp}
          onChange={(followUp) => setCaseData({ ...caseData, followUp })}
        />
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors pb-20">
      {/* Header */}
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        darkMode={settings.darkMode}
        onToggleDarkMode={() => setSettings({ ...settings, darkMode: !settings.darkMode })}
        currentUser={session.currentUser}
        isAdmin={session.isAdminLoggedIn}
        onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
        onLogout={handleLogout}
        savedCasesCount={savedCases.length}
      />

      {/* Smart Toast Banner */}
      {toastMessage && (
        <div className="fixed top-16 right-4 z-50 max-w-sm p-3 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-2xl border border-slate-700 animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Render Main Tab View */}
      <main className="transition-all">
        {activeTab === 'dashboard' && (
          <Dashboard
            onNavigate={setActiveTab}
            onStartNewCase={handleStartNewCase}
            savedCases={savedCases}
            settings={settings}
            currentUser={session.currentUser}
            isAdmin={session.isAdminLoggedIn}
            onViewReport={(c) => {
              setCaseData(c);
              setReportMarkdown(c.generatedReport || generateUniversityLogbookText(c));
              setShowReportModal(true);
            }}
          />
        )}

        {activeTab === 'contactLens' && <ContactLensModule />}

        {activeTab === 'cases' && (
          <PreviousCases
            cases={savedCases}
            onSelectCaseToEdit={(c) => {
              setCaseData(c);
              setActiveTab('form');
            }}
            onDuplicateCase={handleDuplicateCase}
            onDeleteCase={handleDeleteCase}
            onDeleteMultipleCases={handleDeleteMultipleCases}
            onClearAllCases={handleClearAllCases}
            onViewReport={(c) => {
              setCaseData(c);
              setReportMarkdown(c.generatedReport || generateUniversityLogbookText(c));
              setShowReportModal(true);
            }}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsModal
            settings={settings}
            onChangeSettings={setSettings}
            onClose={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'form' && (
          <div className="max-w-6xl mx-auto p-3 sm:p-6 space-y-5">
            {/* Form Top Header Bar */}
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none mb-1">
                    Current Patient
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base">
                    {(caseData.patient.patientNumber || 'ELIZABETH CHENG').toUpperCase()} • {caseData.patient.age || '24'}y • {caseData.patient.gender?.[0]?.toUpperCase() || 'F'}
                  </span>
                </div>
                <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-800"></div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Ref: <span className="font-medium text-slate-700 dark:text-slate-300">#LOG-2024-{(caseData.id || '082').slice(-3)}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => setActiveTab('dashboard')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-md text-xs font-bold transition-colors flex items-center gap-1.5"
                  title="Return to Dashboard"
                >
                  <Home className="w-3.5 h-3.5 text-sky-500" />
                  <span>Dashboard</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveWorkingCase}
                  className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-md text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  {draftSavedAlert ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Save className="w-3.5 h-3.5" />}
                  {draftSavedAlert ? 'SAVED' : 'SAVE DRAFT'}
                </button>

                <button
                  type="button"
                  onClick={handleGenerateReport}
                  className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-md text-xs font-bold shadow-sm shadow-sky-900/20 transition-colors flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  GENERATE LOGBOOK
                </button>
              </div>
            </div>

            {/* Split Form View with Sidebar & Section Content */}
            <div className="flex flex-col md:flex-row gap-5 items-start">
              {/* Sidebar Section Navigator */}
              <div className="w-full md:w-56 shrink-0 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 space-y-1 shadow-xs">
                <div className="px-2 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Sections
                </div>
                {sections.map((sec, idx) => {
                  const isActive = activeSectionIndex === idx;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setActiveSectionIndex(idx)}
                      className={`w-full text-left px-3 py-2 rounded-md text-xs transition-all flex items-center justify-between ${
                        isActive
                          ? 'font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border-l-2 border-sky-500'
                          : 'font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span className="truncate">{sec.title.split('(')[0]}</span>
                      <span className="text-emerald-500 text-[10px] ml-1">●</span>
                    </button>
                  );
                })}
              </div>

              {/* Accordion / Main Active Section Area */}
              <div className="flex-1 w-full space-y-4">
                <div className="space-y-3">
                  {sections.map((sec, idx) => {
                    const isOpen = activeSectionIndex === idx;
                    const IconComp = sec.icon;

                    return (
                      <div
                        key={sec.id}
                        className={`rounded-xl border transition-all overflow-hidden ${
                          isOpen
                            ? 'border-sky-300 dark:border-sky-800 bg-white dark:bg-slate-900 shadow-sm ring-1 ring-sky-200 dark:ring-sky-900/50'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-900'
                        }`}
                      >
                        {/* Section Header */}
                        <button
                          type="button"
                          onClick={() => setActiveSectionIndex(isOpen ? -1 : idx)}
                          className="w-full p-4 text-left flex items-center justify-between gap-3 focus:outline-none"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold ${sec.color}`}
                            >
                              <IconComp className="w-4 h-4" />
                            </div>
                            <div>
                              <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base leading-snug">
                                {sec.title}
                              </h3>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {sec.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                              {idx + 1}/{sections.length}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-slate-400" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-400" />
                            )}
                          </div>
                        </button>

                        {/* Section Body */}
                        {isOpen && (
                          <div className="p-4 sm:p-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                            {sec.component}

                            {/* Navigation Step Buttons */}
                            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => setActiveSectionIndex(idx - 1)}
                                className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold disabled:opacity-30"
                              >
                                &larr; Previous Section
                              </button>

                              {idx < sections.length - 1 ? (
                                <button
                                  type="button"
                                  onClick={() => setActiveSectionIndex(idx + 1)}
                                  className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold transition-colors"
                                >
                                  Next Section &rarr;
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={handleGenerateReport}
                                  className="px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-sm flex items-center gap-1.5 transition-colors"
                                >
                                  <Sparkles className="w-4 h-4" /> Finish & Generate Logbook
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* AI Case Summarization Live Card */}
                <div className="bg-sky-900 rounded-xl p-4 text-white shadow-lg overflow-hidden relative shrink-0 border border-sky-800/80">
                  <div className="absolute right-0 top-0 opacity-10 scale-150 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
                    <Sparkles className="w-32 h-32 text-white" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-sky-300">
                      AI Case Summarization Live
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed font-serif text-sky-50 italic pr-12">
                    "{caseData?.patient?.age || '24'}-year-old {caseData?.patient?.gender || 'female'} patient presents with {caseData?.chiefComplaint?.mainComplaint || 'routine eye examination request'}. Refraction OS/OD: {caseData?.refraction?.subjectiveRx?.OD?.sphere ?? '0.00'}/{caseData?.refraction?.subjectiveRx?.OD?.cylinder ?? '0.00'} OD, {caseData?.refraction?.subjectiveRx?.OS?.sphere ?? '0.00'}/{caseData?.refraction?.subjectiveRx?.OS?.cylinder ?? '0.00'} OS. {caseData?.assessment?.OD?.[0] ? `Assessment OD: ${caseData.assessment.OD[0]}.` : 'Examination in progress...'}"
                  </p>
                </div>
              </div>
            </div>

            {/* Live Overall Simple Note List Preview */}
            <FilledCaseSummaryNoteList caseData={caseData} />
          </div>
        )}
      </main>

      {/* Report Modal */}
      {showReportModal && (
        <ReportViewerModal
          caseData={caseData}
          reportMarkdown={reportMarkdown}
          isGeneratingAI={isGeneratingAI}
          onRegenerateAI={handleGenerateReport}
          onSaveCase={(updated) => {
            const index = savedCases.findIndex((c) => c.id === updated.id);
            if (index >= 0) {
              const updatedList = [...savedCases];
              updatedList[index] = updated;
              setSavedCases(updatedList);
            } else {
              setSavedCases([updated, ...savedCases]);
            }
          }}
          onClose={() => setShowReportModal(false)}
        />
      )}

      {/* Admin Panel Modal */}
      {isAdminPanelOpen && (
        <AdminPanelModal
          isOpen={isAdminPanelOpen}
          onClose={() => setIsAdminPanelOpen(false)}
          onConfigChange={(newConf) => setAdminConfig(newConf)}
        />
      )}
    </div>
  );
}

export default App;

