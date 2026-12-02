import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import CommandPalette from './components/layout/CommandPalette';
import ToastContainer from './components/common/ToastContainer';
import AiChatbot from './components/common/AiChatbot';
import ErrorBoundary from './components/common/ErrorBoundary';
import {
  chatSessionStorage,
  PULSEUP_CHAT_SESSION_EVENT,
  INITIAL_DEFAULT_SESSIONS
} from './services/aiService';

import CareerBoardView from './components/workstations/CareerBoardView';
import OpportunitiesView from './components/workstations/OpportunitiesView';
import ResearchHubView from './components/workstations/ResearchHubView';
import GoalSpacesView from './components/workstations/GoalSpacesView';
import AetcomView from './components/workstations/AetcomView';
import MentorshipView from './components/workstations/MentorshipView';
import CampusView from './components/workstations/CampusView';
import PassportView from './components/workstations/PassportView';
import ChatbotSpaceView from './components/workstations/ChatbotSpaceView';
import ScopesReportView from './components/workstations/ScopesReportView';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Persistent User Profile
  const defaultProfile = {
    name: 'Dr. Aarav Sharma',
    role: 'Senior Resident (JR-2) · MAMC',
    college: 'Maulana Azad Medical College (MAMC), New Delhi',
    nmcNumber: 'DMC/R/142981',
    abdmId: 'aarav.sharma@hpid.abdm',
    score: 785,
    initials: 'AS'
  };

  const [lastEcosystemScreen, setLastEcosystemScreen] = useState('dashboard');

  // Persistent Resident Duty Shift Status
  const [dutyStatus, setDutyStatus] = useState(() => {
    try {
      const saved = localStorage.getItem('pulseup_duty_status');
      if (saved) return saved;
    } catch (e) {
      console.error(e);
    }
    return 'on_duty';
  });

  useEffect(() => {
    try {
      localStorage.setItem('pulseup_duty_status', dutyStatus);
    } catch (e) {
      console.error(e);
    }
  }, [dutyStatus]);

  const dutyCycle = ['on_duty', 'night_call', 'in_ot', 'research', 'off_call'];
  const dutyDescriptions = {
    on_duty: 'Ward Duty Active · Maulana Azad Medical College, Internal Med Ward 4B',
    night_call: 'Night Call Triage Active · Trauma Emergency & ICU Telemetry online',
    in_ot: 'In OT / Procedures · Thoracic Surgery & Emergency Laparotomy',
    research: 'Research Block · Drafting Multi-Center Stroke Thrombolysis Registry',
    off_call: 'Post-Duty Rest · NEET PG Recall Drills & AETCOM Case Review',
  };

  const handleToggleDutyStatus = () => {
    setDutyStatus((prev) => {
      const idx = dutyCycle.indexOf(prev);
      const next = dutyCycle[(idx + 1) % dutyCycle.length];
      addToast({
        type: 'info',
        title: 'Resident Duty Status Switched',
        message: dutyDescriptions[next],
      });
      return next;
    });
  };

  const handleSelectScreen = (screenId) => {
    if (activeScreen !== 'chatbot' && screenId === 'chatbot') {
      setLastEcosystemScreen(activeScreen);
    }
    setActiveScreen(screenId);
  };

  // ── Multi-Threaded Preserved Chat Sessions ──────────────────────────────
  const [chatSessions, setChatSessions] = useState(() => chatSessionStorage.getAllSessions());
  const [activeSessionId, setActiveSessionId] = useState(() => chatSessionStorage.getActiveSessionId());

  // Real-time synchronization across app windows / tabs / events
  useEffect(() => {
    const handleSessionSync = () => {
      setChatSessions(chatSessionStorage.getAllSessions());
      setActiveSessionId(chatSessionStorage.getActiveSessionId());
    };
    window.addEventListener(PULSEUP_CHAT_SESSION_EVENT, handleSessionSync);
    return () => window.removeEventListener(PULSEUP_CHAT_SESSION_EVENT, handleSessionSync);
  }, []);

  const activeSession = chatSessions.find(s => s.id === activeSessionId) || chatSessions[0] || INITIAL_DEFAULT_SESSIONS[0];
  const medimindMessages = activeSession?.messages || [];

  const setMedimindMessages = (updater) => {
    setChatSessions(prev => {
      const currentActiveId = chatSessionStorage.getActiveSessionId();
      const target = prev.find(s => s.id === currentActiveId) || prev[0];
      const newMessages = typeof updater === 'function' ? updater(target?.messages || []) : updater;
      const updated = prev.map(s => s.id === target.id ? { ...s, messages: newMessages, updatedAt: new Date().toISOString() } : s);
      chatSessionStorage.saveAllSessions(updated);
      return updated;
    });
  };

  const handleSelectSession = (sessionId) => {
    setActiveSessionId(sessionId);
    chatSessionStorage.setActiveSessionId(sessionId);
  };

  const handleCreateSession = (opts = {}) => {
    const newSession = chatSessionStorage.createSession(opts);
    setChatSessions(chatSessionStorage.getAllSessions());
    setActiveSessionId(newSession.id);
    addToast({
      type: 'success',
      title: 'New Conversation Created',
      message: `Started workspace: "${newSession.title}"`
    });
    return newSession;
  };

  const handleDeleteSession = (sessionId) => {
    chatSessionStorage.deleteSession(sessionId);
    setChatSessions(chatSessionStorage.getAllSessions());
    setActiveSessionId(chatSessionStorage.getActiveSessionId());
    addToast({
      type: 'info',
      title: 'Conversation Deleted',
      message: 'Chat thread removed from local storage.'
    });
  };

  const handleRenameSession = (sessionId, newTitle) => {
    chatSessionStorage.renameSession(sessionId, newTitle);
    setChatSessions(chatSessionStorage.getAllSessions());
  };

  const handleTogglePinSession = (sessionId) => {
    chatSessionStorage.togglePinSession(sessionId);
    setChatSessions(chatSessionStorage.getAllSessions());
  };

  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('pulseup_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) { console.error(e); }
    return defaultProfile;
  });

  useEffect(() => {
    try {
      localStorage.setItem('pulseup_profile', JSON.stringify(userProfile));
    } catch (e) { console.error(e); }
  }, [userProfile]);

  // Persistent Pulse Credits
  const [credits, setCredits] = useState(() => {
    try {
      const saved = localStorage.getItem('pulseup_credits');
      if (saved !== null) return Number(saved);
    } catch (e) { console.error(e); }
    return 340;
  });

  useEffect(() => {
    try {
      localStorage.setItem('pulseup_credits', String(credits));
    } catch (e) { console.error(e); }
  }, [credits]);

  // Sync dark mode class with root html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const addToast = (toastObj) => {
    const id = Date.now() + Math.random();
    const newToast = { id, ...toastObj };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddCredits = (amount) => {
    setCredits((c) => c + amount);
  };

  const screenTitles = {
    dashboard: 'Daily Career Board & Clinical Cockpit',
    chatbot: 'medimind.ai — Fullscreen Clinical Intelligence Workspace',
    research: 'Research & Publishing Command Centre',
    goalspaces: 'Goal Spaces Workbench (Collaborative Sprints)',
    aetcom: 'AETCOM Bioethics, Attitude & Communication',
    mentorship: 'Async Mentorship Triage (SBAR Protocol)',
    campus: 'Campus Pulse & National Med-Q Arena',
    opportunities: 'Bharat Opportunities Engine (Central Catalog)',
    identity: 'Verified Medical Passport (Credential Ledger)',
    scopes: 'Clinical Practice & System Scopes Report',
  };

  return (
    <div className="flex h-screen h-[100dvh] max-h-[100dvh] w-screen overflow-hidden bg-[#F6F8FB] dark:bg-[#060A13] text-slate-900 dark:text-slate-100 font-sans antialiased overscroll-none clinical-grid relative">
      {/* Subtle Clinical Perimeter Wash */}
      <div className="pointer-events-none absolute -top-48 -left-48 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/[0.08] rounded-full blur-3xl opacity-60 z-0" />
      <div className="pointer-events-none absolute bottom-0 -right-40 w-96 h-96 bg-sky-500/10 dark:bg-cyan-500/[0.07] rounded-full blur-3xl opacity-60 z-0" />

      {/* Sidebar Navigation (Desktop Persistent for Ecosystem + Mobile Drawer for All) */}
      {activeScreen !== 'chatbot' ? (
        <Sidebar
          activeScreen={activeScreen}
          onSelectScreen={handleSelectScreen}
          credits={credits}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
          userProfile={userProfile}
          dutyStatus={dutyStatus}
          onToggleDutyStatus={handleToggleDutyStatus}
          onOpenProfile={() => handleSelectScreen('identity')}
          onOpenCredits={() =>
            addToast({
              type: 'info',
              title: 'Pulse Credits Balance',
              message: `Current Balance: ${credits} PC. Earned via Med-Q, Peer Review & AETCOM Simulations. 150 PC in Active Escrow.`,
            })
          }
        />
      ) : (
        isMobileMenuOpen && (
          <Sidebar
            activeScreen={activeScreen}
            onSelectScreen={(screen) => {
              setIsMobileMenuOpen(false);
              handleSelectScreen(screen);
            }}
            credits={credits}
            isMobileOpen={true}
            onCloseMobile={() => setIsMobileMenuOpen(false)}
            userProfile={userProfile}
            dutyStatus={dutyStatus}
            onToggleDutyStatus={handleToggleDutyStatus}
            onOpenProfile={() => handleSelectScreen('identity')}
            onOpenCredits={() =>
              addToast({
                type: 'info',
                title: 'Pulse Credits Balance',
                message: `Current Balance: ${credits} PC. Earned via Med-Q, Peer Review & AETCOM Simulations. 150 PC in Active Escrow.`,
              })
            }
          />
        )
      )}

      {/* Main Viewport */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0 h-full max-h-full overflow-hidden relative z-10">
        {/* Sticky Frosted Topbar (Hidden in dedicated fullscreen chatbot workspace to maximize screen space) */}
        {activeScreen !== 'chatbot' && (
          <Topbar
            title={screenTitles[activeScreen] || 'PulseUp Clinical OS'}
            onOpenSearch={() => setIsSearchOpen(true)}
            isDarkMode={isDarkMode}
            dutyStatus={dutyStatus}
            onToggleDutyStatus={handleToggleDutyStatus}
            onOpenScopes={() => handleSelectScreen('scopes')}
            onToggleDarkMode={() => {
              setIsDarkMode(!isDarkMode);
              addToast({
                type: 'info',
                title: isDarkMode ? 'Light Theme Activated' : 'Dark Theme Activated',
                message: isDarkMode ? 'Switched to clean daytime clinical palette.' : 'Switched to dark ward palette.',
              });
            }}
            onToggleMobileMenu={() => setIsMobileMenuOpen(prev => !prev)}
          />
        )}

        {/* Scrollable Workspace Body */}
        <main className={`flex-1 min-w-0 min-h-0 ${
          activeScreen === 'chatbot'
            ? 'p-0 w-full h-full max-w-full overflow-hidden flex flex-col'
            : 'overflow-y-auto overscroll-contain p-3 sm:p-4 md:p-6 pb-28 sm:pb-32 max-w-[1500px] w-full mx-auto scroll-smooth'
        }`}>
          <ErrorBoundary onNavigateHome={() => handleSelectScreen('dashboard')}>
            {activeScreen === 'dashboard' && (
              <CareerBoardView
                onNavigate={handleSelectScreen}
                isDarkMode={isDarkMode}
                onToast={addToast}
                dutyStatus={dutyStatus}
                userProfile={userProfile}
              />
            )}
            {activeScreen === 'chatbot' && (
              <ChatbotSpaceView
                messages={medimindMessages}
                setMessages={setMedimindMessages}
                chatSessions={chatSessions}
                activeSessionId={activeSessionId}
                onSelectSession={handleSelectSession}
                onCreateSession={handleCreateSession}
                onDeleteSession={handleDeleteSession}
                onRenameSession={handleRenameSession}
                onTogglePinSession={handleTogglePinSession}
                onToast={addToast}
                onAddCredits={handleAddCredits}
                onReturnToEcosystem={() => handleSelectScreen(lastEcosystemScreen || 'dashboard')}
                ecosystemScreenName={screenTitles[lastEcosystemScreen] || 'Career Board'}
                isDarkMode={isDarkMode}
                onToggleDarkMode={() => {
                  setIsDarkMode(!isDarkMode);
                  addToast({
                    type: 'info',
                    title: isDarkMode ? 'Light Theme Activated' : 'Dark Theme Activated',
                    message: isDarkMode ? 'Switched to clean daytime clinical palette.' : 'Switched to dark ward palette.',
                  });
                }}
                onToggleMobileMenu={() => setIsMobileMenuOpen(prev => !prev)}
              />
            )}
            {activeScreen === 'opportunities' && (
              <OpportunitiesView onToast={addToast} />
            )}
            {activeScreen === 'research' && (
              <ResearchHubView
                onToast={addToast}
                onAddCredits={handleAddCredits}
              />
            )}
            {activeScreen === 'goalspaces' && (
              <GoalSpacesView onToast={addToast} />
            )}
            {activeScreen === 'aetcom' && (
              <AetcomView
                onToast={addToast}
                onAddCredits={handleAddCredits}
              />
            )}
            {activeScreen === 'mentorship' && (
              <MentorshipView
                onToast={addToast}
                onAddCredits={handleAddCredits}
              />
            )}
            {activeScreen === 'campus' && (
              <CampusView
                onToast={addToast}
                onAddCredits={handleAddCredits}
              />
            )}
            {activeScreen === 'identity' && (
              <PassportView
                onToast={addToast}
                credits={credits}
                userProfile={userProfile}
                onUpdateProfile={setUserProfile}
                onNavigate={handleSelectScreen}
              />
            )}
            {activeScreen === 'scopes' && (
              <ScopesReportView
                onToast={addToast}
                onNavigate={handleSelectScreen}
                userProfile={userProfile}
                credits={credits}
              />
            )}
          </ErrorBoundary>
        </main>
      </div>

      {/* Global Cmd+K Search Modal */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={setIsSearchOpen}
        onSelectScreen={handleSelectScreen}
      />

      {/* Stacked Bottom-Right Toast Notifications */}
      <ToastContainer toasts={toasts} onClose={removeToast} />

      {/* PulseUp Floating medimind.ai Assistant (Active only in PulseUp Ecosystem; automatically hidden inside the Fullscreen medimind.ai Workspace) */}
      {activeScreen !== 'chatbot' && (
        <AiChatbot
          messages={medimindMessages}
          setMessages={setMedimindMessages}
          chatSessions={chatSessions}
          activeSessionId={activeSessionId}
          onSelectSession={handleSelectSession}
          onCreateSession={handleCreateSession}
          onDeleteSession={handleDeleteSession}
          onToast={addToast}
          onOpenSpace={() => handleSelectScreen('chatbot')}
        />
      )}
    </div>
  );
}
