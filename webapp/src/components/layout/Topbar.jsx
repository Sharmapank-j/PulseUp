import React from 'react';
import { Search, Sun, Moon, Menu, FileBarChart2, Activity } from 'lucide-react';

export default function Topbar({
  title,
  onOpenSearch,
  isDarkMode,
  onToggleDarkMode,
  onToggleMobileMenu,
  dutyStatus = 'on_duty',
  onToggleDutyStatus,
  onOpenScopes,
}) {
  const dutyLabels = {
    on_duty: { label: 'Ward Duty', color: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25' },
    night_call: { label: 'Night Call', color: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25' },
    in_ot: { label: 'In OT', color: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25' },
    research: { label: 'Research Block', color: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25' },
    off_call: { label: 'Post-Duty Rest', color: 'bg-slate-500/12 text-slate-600 dark:text-slate-300 border-slate-500/25' },
  };

  const activeDuty = dutyLabels[dutyStatus] || dutyLabels.on_duty;

  return (
    <header className="h-[54px] sticky top-0 z-20 backdrop-blur-2xl bg-white/85 dark:bg-[#060A13]/85 border-b border-slate-200/90 dark:border-white/[0.07] px-3.5 md:px-6 flex items-center justify-between gap-3">
      {/* Mobile Menu & Viewport Breadcrumb */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] flex-shrink-0"
          title="Open Navigation"
          aria-label="Open Navigation"
        >
          <Menu size={17} />
        </button>

        <div className="min-w-0 flex items-center gap-2">
          <span className="hidden sm:inline-block w-1.5 h-4 rounded-full bg-emerald-500/80" />
          <h1 className="font-display font-bold text-xs md:text-sm tracking-tight text-slate-900 dark:text-white truncate">
            {title}
          </h1>
        </div>
      </div>

      {/* Center Command Search Trigger */}
      <button
        onClick={onOpenSearch}
        className="flex items-center gap-2.5 px-3 md:px-3.5 py-1.5 rounded-xl text-xs bg-slate-100/85 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/[0.08] text-slate-500 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.08] hover:border-emerald-500/40 transition-all group max-w-xs sm:max-w-sm flex-1 md:flex-initial justify-between"
      >
        <span className="flex items-center gap-2 min-w-0">
          <Search size={13} className="text-slate-400 group-hover:text-emerald-500 transition-colors flex-shrink-0" />
          <span className="hidden lg:inline font-sans text-xs truncate">Search workstations, CRediT, grants, scopes…</span>
          <span className="lg:hidden hidden sm:inline font-sans text-xs truncate">Search clinical OS…</span>
          <span className="sm:hidden font-sans text-xs truncate">Search…</span>
        </span>
        <kbd className="hidden sm:inline text-[9.5px] font-mono font-bold bg-white dark:bg-white/[0.09] px-1.5 py-0.5 rounded border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
          ⌘K
        </kbd>
      </button>

      {/* Right Clinical Controls */}
      <div className="flex items-center gap-1.5 md:gap-2 flex-shrink-0">
        {/* Live Sinus Telemetry ECG */}
        <div
          className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/[0.08] dark:bg-emerald-500/[0.1] border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono select-none"
          title="PulseUp Telemetry Engine Healthy"
        >
          <Activity size={12} className="text-emerald-500" />
          <svg className="w-8 h-3 text-emerald-500" viewBox="0 0 70 20" fill="none">
            <path
              d="M 0 10 L 15 10 L 18 10 L 22 6 L 25 10 L 28 10 L 32 2 L 36 18 L 40 10 L 44 10 L 48 7 L 52 10 L 70 10"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-ecg"
            />
          </svg>
          <span className="font-bold">72 BPM</span>
        </div>

        {/* Direct Scopes Report Shortcut */}
        {onOpenScopes && (
          <button
            onClick={onOpenScopes}
            title="Open Clinical & Verification Scopes Report"
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20 text-[10px] font-mono font-bold transition-colors"
          >
            <FileBarChart2 size={12} />
            <span>Scopes Report</span>
          </button>
        )}

        {/* Clickable Duty Shift Badge */}
        <button
          onClick={onToggleDutyStatus}
          title="Click to cycle Resident Shift"
          className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono font-bold transition-all hover:brightness-105 ${activeDuty.color}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          <span>{activeDuty.label}</span>
        </button>

        {/* Dark / White-Coat Theme Switcher */}
        <button
          onClick={onToggleDarkMode}
          title={isDarkMode ? 'Switch to Daytime Clinical White-Coat Theme' : 'Switch to Dark ICU Console Theme'}
          className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.08] border border-slate-200/90 dark:border-white/[0.08] transition-all hover:border-emerald-500/40"
        >
          {isDarkMode ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-sky-600" />}
        </button>
      </div>
    </header>
  );
}
