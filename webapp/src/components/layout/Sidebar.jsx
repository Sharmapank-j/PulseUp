import React from 'react';
import {
  LayoutDashboard,
  FlaskConical,
  Target,
  Stethoscope,
  MessageSquare,
  Award,
  Compass,
  CreditCard,
  Sparkles,
  Maximize2,
  X,
  FileBarChart2,
  Coins,
  RefreshCw,
} from 'lucide-react';

export default function Sidebar({
  activeScreen,
  onSelectScreen,
  credits = 340,
  onOpenCredits,
  isMobileOpen = false,
  onCloseMobile,
  userProfile = { name: 'Dr. Aarav Sharma', role: 'JR-2 Internal Medicine · MAMC', score: 785, initials: 'AS' },
  onOpenProfile,
  dutyStatus = 'on_duty',
  onToggleDutyStatus
}) {
  const navItems = [
    { id: 'dashboard', label: 'Career Cockpit', icon: LayoutDashboard, badge: 'Live', section: 'Clinical Suite' },
    { id: 'chatbot', label: 'medimind.ai', icon: Sparkles, badge: 'Edge + 3.8', section: 'Clinical Suite' },
    { id: 'research', label: 'Research Hub', icon: FlaskConical, badge: '2 Active', section: 'Clinical Suite' },
    { id: 'goalspaces', label: 'Goal Spaces', icon: Target, badge: '6 Sprints', section: 'Clinical Suite' },
    { id: 'aetcom', label: 'AETCOM Bioethics', icon: Stethoscope, badge: '22/27', section: 'Ethics & Mentorship' },
    { id: 'mentorship', label: 'Async Mentorship', icon: MessageSquare, badge: '1 SBAR', section: 'Ethics & Mentorship' },
    { id: 'campus', label: 'Campus & Med-Q', icon: Award, badge: 'Daily Q', section: 'Bharat Network' },
    { id: 'opportunities', label: 'Bharat Opps', icon: Compass, badge: '68 Live', section: 'Bharat Network' },
    { id: 'identity', label: 'Medical Passport', icon: CreditCard, badge: 'Verified', section: 'Credential & Audit' },
    { id: 'scopes', label: 'Scopes Report', icon: FileBarChart2, badge: '96/96 QA', section: 'Credential & Audit' },
  ];

  const sections = ['Clinical Suite', 'Ethics & Mentorship', 'Bharat Network', 'Credential & Audit'];

  const dutyMeta = {
    on_duty: { label: 'On Ward Duty', dot: 'bg-emerald-400', badge: 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25' },
    night_call: { label: 'Night Call Triage', dot: 'bg-rose-400', badge: 'text-rose-700 dark:text-rose-300 bg-rose-500/10 border-rose-500/25' },
    in_ot: { label: 'In OT / Procedures', dot: 'bg-sky-400', badge: 'text-sky-700 dark:text-sky-300 bg-sky-500/10 border-sky-500/25' },
    research: { label: 'Research Block', dot: 'bg-violet-400', badge: 'text-violet-700 dark:text-violet-300 bg-violet-500/10 border-violet-500/25' },
    off_call: { label: 'Post-Duty Rest', dot: 'bg-slate-400', badge: 'text-slate-600 dark:text-slate-400 bg-slate-500/10 border-slate-500/25' },
  };

  const currentDuty = dutyMeta[dutyStatus] || dutyMeta.on_duty;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white/95 dark:bg-[#090E1A]/95 border-r border-slate-200/90 dark:border-white/[0.075] select-none backdrop-blur-2xl">
      {/* Brand Header */}
      <div className="px-4 py-3.5 flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.07]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 relative flex-shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12h4l2.5-6.5L13.5 19l3-7H21" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-extrabold text-[15px] tracking-tight text-slate-900 dark:text-white">PulseUp</span>
              <span className="text-[8px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-1.5 py-0.5 rounded">
                OS v2
              </span>
            </div>
            <p className="text-[9.5px] font-mono text-slate-500 dark:text-slate-400 truncate">Clinical Career Telemetry</p>
          </div>
        </div>

        {isMobileOpen && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10"
            aria-label="Close navigation drawer"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {/* Resident Credential Smartcard */}
      <div className="p-2.5 mx-2.5 my-2.5 rounded-2xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/[0.07] transition-colors hover:border-emerald-500/35">
        <div
          onClick={() => {
            if (onOpenProfile) onOpenProfile();
            else onSelectScreen('identity');
            if (onCloseMobile) onCloseMobile();
          }}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="relative flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 text-white font-bold text-xs flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              {userProfile.initials || 'AS'}
            </div>
            <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-[#090E1A] ${currentDuty.dot}`} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              {userProfile.name}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate font-mono">
              {userProfile.role}
            </p>
          </div>
          <div className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded-md flex-shrink-0">
            {userProfile.score || 785}
          </div>
        </div>

        {onToggleDutyStatus && (
          <button
            onClick={onToggleDutyStatus}
            className={`mt-2 w-full flex items-center justify-between px-2.5 py-1 rounded-lg border text-[9.5px] font-mono font-semibold transition-all hover:brightness-105 ${currentDuty.badge}`}
            title="Click to cycle Resident Duty Status"
          >
            <span className="flex items-center gap-1.5 truncate">
              <span className={`w-1.5 h-1.5 rounded-full ${currentDuty.dot} flex-shrink-0`} />
              <span className="truncate">{currentDuty.label}</span>
            </span>
            <RefreshCw size={10} className="opacity-70 flex-shrink-0" />
          </button>
        )}
      </div>

      {/* Featured medimind.ai AI Command Card */}
      <div className="px-2.5 pb-2">
        <button
          onClick={() => {
            onSelectScreen('chatbot');
            if (onCloseMobile) onCloseMobile();
          }}
          className={`w-full group relative overflow-hidden rounded-xl p-2.5 flex items-center justify-between text-left transition-all duration-200 border ${
            activeScreen === 'chatbot'
              ? 'bg-gradient-to-r from-emerald-500/20 via-teal-500/15 to-cyan-500/15 border-emerald-500/45 shadow-md shadow-emerald-500/10'
              : 'bg-slate-50/80 dark:bg-white/[0.03] border-slate-200 dark:border-white/[0.08] hover:border-emerald-500/40 hover:bg-emerald-500/[0.06]'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center text-white shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform">
              <Sparkles size={14} />
            </div>
            <div className="min-w-0">
              <span className="font-display font-bold text-xs text-slate-900 dark:text-white tracking-tight block">
                medimind.ai
              </span>
              <p className="text-[9.5px] text-slate-500 dark:text-slate-400 font-mono truncate">
                Gemini 3.8 + AgentX
              </p>
            </div>
          </div>
          <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 flex items-center gap-1">
            <Maximize2 size={9} /> Open
          </span>
        </button>
      </div>

      {/* Grouped Navigation Sections */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-1 space-y-4 no-scrollbar">
        {sections.map(sec => (
          <div key={sec}>
            <p className="px-2 text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-1">
              {sec}
            </p>
            <div className="space-y-0.5">
              {navItems.filter(item => item.section === sec).map(item => {
                const Icon = item.icon;
                const isActive = activeScreen === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectScreen(item.id);
                      if (onCloseMobile) onCloseMobile();
                    }}
                    className={`relative w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium transition-all group ${
                      isActive
                        ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-500/25'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/90 dark:hover:bg-white/[0.04] hover:text-slate-900 dark:hover:text-slate-100 border border-transparent'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-emerald-500" />
                    )}
                    <Icon
                      size={15}
                      className={`flex-shrink-0 transition-colors ${
                        isActive
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span className={`ml-auto text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded-md ${
                        item.badge === 'Live' || item.badge === 'Daily Q'
                          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25'
                          : item.id === 'scopes'
                          ? 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border border-sky-500/20'
                          : isActive
                          ? 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200'
                          : 'bg-slate-200/70 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer Pulse Credits Vault */}
      <div
        onClick={() => {
          onOpenCredits();
          if (onCloseMobile) onCloseMobile();
        }}
        className="p-3 border-t border-slate-200/80 dark:border-white/[0.07] bg-slate-50/70 dark:bg-black/25 hover:bg-slate-100/80 dark:hover:bg-white/[0.04] cursor-pointer transition-colors"
      >
        <div className="flex items-center justify-between text-[11px] mb-1.5 font-mono">
          <span className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[9px] flex items-center gap-1.5">
            <Coins size={12} className="text-amber-500" />
            <span>Pulse Credits</span>
          </span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{credits} PC</span>
        </div>
        <div className="h-1.5 w-full bg-slate-200 dark:bg-white/[0.08] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (credits / 1000) * 100)}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-400 dark:text-slate-500 mt-1">
          <span>Fellowship Tier 3</span>
          <span>{((credits / 1000) * 100).toFixed(0)}% · 150 Escrow</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex w-[232px] flex-shrink-0 flex-col h-screen z-20">
        {sidebarContent}
      </aside>

      {/* Mobile Sliding Drawer & Backdrop */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm transition-opacity"
          />
          <div className="relative w-[264px] max-w-[82vw] h-full shadow-2xl z-10 animate-slideRight">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
